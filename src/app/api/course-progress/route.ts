import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
import { challengeData } from "@/lib/challenge-data";
import { courseData } from "@/lib/course-data";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const student = await getCurrentStudent();
  if (!student) return NextResponse.json({ courses: courseData.map((course) => ({ ...course, percentage: 0 })) });

  const challenges = await prisma.challenge.findMany({ where: { slug: { in: challengeData.map((challenge) => challenge.slug) } }, select: { id: true, slug: true } });
  const challengeIds = challenges.map((challenge) => challenge.id);
  const progress = await prisma.progress.findMany({ where: { studentId: student.id, challengeId: { in: challengeIds }, completed: true }, select: { challengeId: true } });
  const completedIds = new Set(progress.map((item) => item.challengeId));

  return NextResponse.json({ courses: courseData.map((course) => {
    const challenge = challenges.find((item) => item.slug === course.challengeSlug);
    return { ...course, percentage: challenge && completedIds.has(challenge.id) ? 100 : 0 };
  }) });
}