import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
import { challengeData } from "@/lib/challenge-data";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const student = await getCurrentStudent();
  if (!student) return NextResponse.json({ error: "Sign in to view progress." }, { status: 401 });
  const progress = await prisma.progress.findMany({ where: { studentId: student.id }, include: { challenge: true }, orderBy: { completedAt: "desc" } });
  const attempts = await prisma.quizAttempt.findMany({
    where: { studentId: student.id },
    include: { challenge: { select: { title: true, slug: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ student: { displayName: student.displayName, gradeBand: student.gradeBand }, progress, attempts });
}

export async function POST(request: Request) {
  const student = await getCurrentStudent();
  if (!student) return NextResponse.json({ error: "Sign in to record progress." }, { status: 401 });
  const body = await request.json();
  const slug = typeof body.slug === "string" ? body.slug : "";
  const score = typeof body.score === "number" && Number.isFinite(body.score) ? Math.max(0, Math.round(body.score)) : 0;
  const challenge = challengeData.find((item) => item.slug === slug);
  if (!challenge) return NextResponse.json({ error: "Challenge not found." }, { status: 404 });

  const savedChallenge = await prisma.challenge.upsert({ where: { slug: challenge.slug }, update: { title: challenge.title, category: challenge.category, gradeBand: challenge.gradeBand, difficulty: challenge.difficulty, points: challenge.points, description: challenge.description }, create: challenge });
  const progress = await prisma.progress.upsert({
    where: { studentId_challengeId: { studentId: student.id, challengeId: savedChallenge.id } },
    update: { completed: true, score, completedAt: new Date() },
    create: { studentId: student.id, challengeId: savedChallenge.id, completed: true, score, completedAt: new Date() },
    include: { challenge: true },
  });
  return NextResponse.json({ progress });
}