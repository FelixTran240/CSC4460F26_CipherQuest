import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
import { challengeData } from "@/lib/challenge-data";
import { evaluateChallengeChoice, getChallengeActivity } from "@/lib/challenge-activity";
import { courseData } from "@/lib/course-data";
import { prisma } from "@/lib/prisma";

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
    },
  });
}

export async function POST(request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const challenge = challengeData.find((item) => item.slug === slug);
  const evaluation = getChallengeActivity(slug);
  if (!challenge || !evaluation) return NextResponse.json({ error: "Challenge not found." }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid challenge answer." }, { status: 400 });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid challenge answer." }, { status: 400 });
  }

  const choice = "choice" in body ? body.choice : undefined;
  const hintUsed = "hintUsed" in body ? body.hintUsed : undefined;
  if (typeof choice !== "number" || !Number.isInteger(choice) || typeof hintUsed !== "boolean") {
    return NextResponse.json({ error: "Invalid challenge answer." }, { status: 400 });
  }
  const result = evaluateChallengeChoice(slug, choice);
  if (!result) return NextResponse.json({ error: "Choose an available answer." }, { status: 400 });

  const student = await getCurrentStudent();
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
      await transaction.challengeAttempt.create({
        data: {
          studentId: student.id,
          challengeId: savedChallenge.id,
          selectedChoice: choice,
          correct: result.correct,
          hintsUsed: hintUsed ? 1 : 0,
        },
      });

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

  return NextResponse.json({ ...result, saved });
}
