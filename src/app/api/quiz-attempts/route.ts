import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { courseData } from "@/lib/course-data";
import { quizPassed, validateQuizAttempt } from "@/lib/quiz-validation";

export async function POST(request: Request) {
  const student = await getCurrentStudent();
  if (!student) return NextResponse.json({ error: "Sign in to save quiz attempts." }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid quiz attempt." }, { status: 400 });
  }

  const validatedAttempt = validateQuizAttempt(body);
  if (!validatedAttempt) {
    return NextResponse.json({ error: "Invalid quiz attempt." }, { status: 400 });
  }
  const { challenge, score, maxScore, answers } = validatedAttempt;
  const course = courseData.find((item) => item.challengeSlug === challenge.slug);
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  const completedSlides = await prisma.lessonProgress.count({
    where: { studentId: student.id, courseSlug: course.slug },
  });
  if (completedSlides !== course.slideCount) {
    return NextResponse.json({ error: "Complete every lesson page before submitting the quiz." }, { status: 409 });
  }

  const passed = quizPassed(challenge.slug, score, maxScore);

  const result = await prisma.$transaction(async (transaction) => {
    const savedChallenge = await transaction.challenge.upsert({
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

    const attempt = await transaction.quizAttempt.create({
      data: { studentId: student.id, challengeId: savedChallenge.id, score, maxScore, passed, answers: JSON.stringify(answers) },
      include: { challenge: { select: { title: true, slug: true } } },
    });

    if (passed) {
      await transaction.progress.upsert({
        where: { studentId_challengeId: { studentId: student.id, challengeId: savedChallenge.id } },
        update: { completed: true, score },
        create: { studentId: student.id, challengeId: savedChallenge.id, completed: true, score, completedAt: new Date() },
      });
    }

    return { attempt, passed };
  });

  return NextResponse.json(result);
}
