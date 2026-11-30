import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
import { courseData } from "@/lib/course-data";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const student = await getCurrentStudent();
  const completedSlides = student
    ? await prisma.lessonProgress.findMany({
      where: { studentId: student.id, courseSlug: { in: courseData.map((course) => course.slug) } },
      select: { courseSlug: true, slideIndex: true },
    })
    : [];
  const completedByCourse = new Map<string, Set<number>>();
  for (const slide of completedSlides) {
    const indexes = completedByCourse.get(slide.courseSlug) ?? new Set<number>();
    indexes.add(slide.slideIndex);
    completedByCourse.set(slide.courseSlug, indexes);
  }

  return NextResponse.json({
    courses: courseData.map((course) => {
      const completedCount = completedByCourse.get(course.slug)?.size ?? 0;
      return {
        ...course,
        completedSlides: completedCount,
        totalSlides: course.slideCount,
        percentage: Math.floor((completedCount / course.slideCount) * 100),
      };
    }),
  });
}