import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
import { challengeData } from "@/lib/challenge-data";
import {
  evaluateChallengeChoice,
  evaluateChallengeFlag,
  getChallengeFlagEnvironmentVariable,
  getChallengeActivity,
  isValidChallengeFlag,
} from "@/lib/challenge-activity";
import {
  flagRateLimitWindowMs,
  getFlagRateLimitBucketKeys,
  recordFlagRateLimitAttempt,
} from "@/lib/flag-rate-limit";
import { courseData } from "@/lib/course-data";
import { prisma } from "@/lib/prisma";
import { isSameOriginRequest, readLimitedRequestBody } from "@/lib/request-safety";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const challenge = challengeData.find((item) => item.slug === slug);
  const activity = getChallengeActivity(slug);
  if (!challenge || !activity) return NextResponse.json({ error: "Challenge not found." }, { status: 404 });

  return NextResponse.json({
    challenge: {
      slug: challenge.slug,
      title: challenge.title,
      category: challenge.category,
      gradeBand: challenge.gradeBand,
      points: challenge.points,
      lessonPath: challenge.coursePath,
    },
    activity: {
      prompt: activity.prompt,
      choices: activity.choices,
      hint: activity.hint,
      flagClue: activity.flagClue,
    },
  });
}

export async function POST(request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const challenge = challengeData.find((item) => item.slug === slug);
  const evaluation = getChallengeActivity(slug);
  if (!challenge || !evaluation) return NextResponse.json({ error: "Challenge not found." }, { status: 404 });

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 1024) {
    return NextResponse.json({ error: "Submission is too large." }, { status: 413 });
  }

  let rawBody: string | null;
  try {
    rawBody = await readLimitedRequestBody(request, 1024);
  } catch {
    return NextResponse.json({ error: "Unable to read challenge submission." }, { status: 400 });
  }
  if (rawBody === null) return NextResponse.json({ error: "Submission is too large." }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid challenge answer." }, { status: 400 });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid challenge answer." }, { status: 400 });
  }

  let choice: number | null = null;
  let hintUsed = false;
  let result: ReturnType<typeof evaluateChallengeChoice> = null;
  let student: Awaited<ReturnType<typeof getCurrentStudent>> = null;
  let studentLoaded = false;

  if ("flag" in body) {
    const submittedFlag = typeof body.flag === "string" ? body.flag.trim() : "";
    if (Object.keys(body).length !== 1 || !isValidChallengeFlag(submittedFlag)) {
      return NextResponse.json({ error: "Invalid flag submission." }, { status: 400 });
    }
    if (!isSameOriginRequest(request)) {
      return NextResponse.json({ error: "Flag submissions must come from this site." }, { status: 403 });
    }
    const flagEnvironmentVariable = getChallengeFlagEnvironmentVariable(slug);
    const expectedFlag = flagEnvironmentVariable ? process.env[flagEnvironmentVariable] : undefined;
    if (!expectedFlag || !isValidChallengeFlag(expectedFlag)) {
      console.error(`Flag configuration is missing or invalid for challenge ${slug}.`);
      return NextResponse.json({ error: "Flag submissions are temporarily unavailable." }, { status: 503 });
    }

    const rateLimitSecret = process.env.FLAG_RATE_LIMIT_SECRET;
    if (!rateLimitSecret || rateLimitSecret.length < 32) {
      console.error("FLAG_RATE_LIMIT_SECRET must contain at least 32 characters.");
      return NextResponse.json({ error: "Flag submissions are temporarily unavailable." }, { status: 503 });
    }

    try {
      student = await getCurrentStudent();
      studentLoaded = true;
      const bucketKeys = getFlagRateLimitBucketKeys(request, student?.id ?? null, rateLimitSecret);
      if (bucketKeys.length === 0) {
        return NextResponse.json({ error: "Flag submissions are temporarily unavailable." }, { status: 503 });
      }
      const rateLimited = await recordFlagRateLimitAttempt(slug, bucketKeys);
      if (rateLimited) {
        return NextResponse.json(
          {
            error: `Too many flag attempts. Try again in ${Math.ceil(flagRateLimitWindowMs / 60000)} minutes.`,
          },
          { status: 429 },
        );
      }
    } catch (error) {
      console.error("Flag rate limiting failed", error);
      return NextResponse.json({ error: "Flag submissions are temporarily unavailable." }, { status: 503 });
    }
    result = evaluateChallengeFlag(submittedFlag, expectedFlag);
  } else {
    const submittedChoice = "choice" in body ? body.choice : undefined;
    const submittedHintUsed = "hintUsed" in body ? body.hintUsed : undefined;
    if (
      Object.keys(body).length !== 2 ||
      typeof submittedChoice !== "number" ||
      !Number.isInteger(submittedChoice) ||
      typeof submittedHintUsed !== "boolean"
    ) {
      return NextResponse.json({ error: "Invalid challenge answer." }, { status: 400 });
    }
    choice = submittedChoice;
    hintUsed = submittedHintUsed;
    result = evaluateChallengeChoice(slug, submittedChoice);
  }
  if (!result) return NextResponse.json({ error: "Choose an available answer." }, { status: 400 });

  if (!studentLoaded) student = await getCurrentStudent();
  let saved = false;
  if (student) {
    const course = courseData.find((item) => item.challengeSlug === slug);
    if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });
    const completedSlides = await prisma.lessonProgress.count({
      where: { studentId: student.id, courseSlug: course.slug },
    });
    if (completedSlides !== course.slideCount) {
      return NextResponse.json({ error: "Complete every lesson page before attempting this challenge." }, { status: 409 });
    }

    if (choice !== null || result.correct) {
      const savedChallenge = await prisma.challenge.upsert({
        where: { slug: challenge.slug },
        update: { title: challenge.title, category: challenge.category, gradeBand: challenge.gradeBand, difficulty: challenge.difficulty, points: challenge.points, description: challenge.description },
        create: {
          slug: challenge.slug,
          title: challenge.title,
          category: challenge.category,
          gradeBand: challenge.gradeBand,
          difficulty: challenge.difficulty,
          points: challenge.points,
          description: challenge.description,
        },
      });

      await prisma.$transaction(async (transaction) => {
        if (choice !== null) {
          await transaction.challengeAttempt.create({
            data: {
              studentId: student.id,
              challengeId: savedChallenge.id,
              selectedChoice: choice,
              correct: result.correct,
              hintsUsed: hintUsed ? 1 : 0,
            },
          });
        }

        if (result.correct) {
          await transaction.progress.upsert({
            where: { studentId_challengeId: { studentId: student.id, challengeId: savedChallenge.id } },
            update: { completed: true, score: challenge.points },
            create: {
              studentId: student.id,
              challengeId: savedChallenge.id,
              completed: true,
              score: challenge.points,
              completedAt: new Date(),
            },
          });
        }
      });
      saved = true;
    }
  }

  return NextResponse.json({ ...result, saved });
}
