import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";
import { courseData } from "@/lib/course-data";
import { prisma } from "@/lib/prisma";

function findCourse(courseSlug: string | null) {
  return courseData.find((course) => course.slug === courseSlug);
}

export async function GET(request: Request) {
  const courseSlug = new URL(request.url).searchParams.get("courseSlug");
  const course = findCourse(courseSlug);
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  const student = await getCurrentStudent();
  if (!student) {
    return NextResponse.json({ signedIn: false, slideCount: course.slideCount, completedSlideIndexes: [] });
  }

  const completedSlides = await prisma.lessonProgress.findMany({
    where: { studentId: student.id, courseSlug: course.slug },
    select: { slideIndex: true },
    orderBy: { slideIndex: "asc" },
  });

  return NextResponse.json({
    signedIn: true,
    slideCount: course.slideCount,
    completedSlideIndexes: completedSlides.map((slide) => slide.slideIndex),
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid lesson progress request." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid lesson progress request." }, { status: 400 });
  }

  const courseSlug = "courseSlug" in body ? body.courseSlug : undefined;
  const slideIndex = "slideIndex" in body ? body.slideIndex : undefined;
  if (typeof courseSlug !== "string" || typeof slideIndex !== "number" || !Number.isInteger(slideIndex)) {
    return NextResponse.json({ error: "Invalid lesson progress request." }, { status: 400 });
  }
  const course = findCourse(courseSlug);
  if (!course || slideIndex < 0 || slideIndex >= course.slideCount) {
    return NextResponse.json({ error: "Invalid lesson progress request." }, { status: 400 });
  }

  const student = await getCurrentStudent();
  if (!student) return NextResponse.json({ error: "Sign in to save lesson progress." }, { status: 401 });

  const index = slideIndex;
  if (index > 0) {
    const previousSlide = await prisma.lessonProgress.findUnique({
      where: {
        studentId_courseSlug_slideIndex: {
          studentId: student.id,
          courseSlug: course.slug,
          slideIndex: index - 1,
        },
      },
      select: { id: true },
    });
    if (!previousSlide) {
      return NextResponse.json({ error: "Complete the previous page first." }, { status: 409 });
    }
  }

  await prisma.lessonProgress.upsert({
    where: {
      studentId_courseSlug_slideIndex: {
        studentId: student.id,
        courseSlug: course.slug,
        slideIndex: index,
      },
    },
    update: {},
    create: { studentId: student.id, courseSlug: course.slug, slideIndex: index },
  });

  const completedSlides = await prisma.lessonProgress.findMany({
    where: { studentId: student.id, courseSlug: course.slug },
    select: { slideIndex: true },
    orderBy: { slideIndex: "asc" },
  });

  return NextResponse.json({
    signedIn: true,
    slideCount: course.slideCount,
    completedSlideIndexes: completedSlides.map((slide) => slide.slideIndex),
  });
}
