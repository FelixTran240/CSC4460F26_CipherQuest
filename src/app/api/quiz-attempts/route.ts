import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { quizPassed, validateQuizAttempt } from "@/lib/quiz-validation";

export async function POST(request: Request) {
  const student = await getCurrentStudent();
  if (!student) return NextResponse.json({ error: "Sign in to save quiz attempts." }, { status: 401 });

  const body = await request.json();
  const validatedAttempt = validateQuizAttempt(body);
  if (!validatedAttempt) {
    return NextResponse.json({ error: "Invalid quiz attempt." }, { status: 400 });
  }
  const { challenge, score, maxScore, answers } = validatedAttempt;

  const savedChallenge = await prisma.challenge.upsert({
    where: { slug: challenge.slug },
    update: { title: challenge.title, category: challenge.category, gradeBand: challenge.gradeBand, difficulty: challenge.difficulty, points: challenge.points, description: challenge.description },
    create: challenge,
  });
  const passed = quizPassed(challenge.slug, score, maxScore);
  const attempt = await prisma.quizAttempt.create({
    data: { studentId: student.id, challengeId: savedChallenge.id, score, maxScore, passed, answers: JSON.stringify(answers) },
    include: { challenge: { select: { title: true, slug: true } } },
  });

  if (passed) {
    await prisma.progress.upsert({
      where: { studentId_challengeId: { studentId: student.id, challengeId: savedChallenge.id } },
      update: { completed: true, score, completedAt: new Date() },
      create: { studentId: student.id, challengeId: savedChallenge.id, completed: true, score, completedAt: new Date() },
    });
  }

  return NextResponse.json({ attempt, passed });
}
