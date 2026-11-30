import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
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
  const challengeAttempts = await prisma.challengeAttempt.findMany({
    where: { studentId: student.id },
    include: { challenge: { select: { title: true, slug: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ student: { displayName: student.displayName, gradeBand: student.gradeBand }, progress, attempts, challengeAttempts });
}