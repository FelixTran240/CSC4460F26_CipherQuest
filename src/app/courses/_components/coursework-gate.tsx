"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { getCourse } from "@/lib/course-data";
import useLessonProgress from "./use-lesson-progress";

type CourseworkGateProps = {
  courseSlug: string;
  children: ReactNode;
  activityName: string;
};

export default function CourseworkGate({ courseSlug, children, activityName }: CourseworkGateProps) {
  const course = getCourse(courseSlug);
  const progress = useLessonProgress(courseSlug, course.slideCount);

  if (progress.loading) {
    return <main className="inner-page"><div className="inner-content narrow"><p className="section-kicker">Checking your lesson</p><h1>Loading<br /><em>progress.</em></h1></div></main>;
  }

  if (progress.error && !progress.ready) {
    return <main className="inner-page"><div className="inner-content narrow"><p className="section-kicker">Progress check</p><h1>Could not check<br /><em>your progress.</em></h1><p className="inner-lede">{progress.error}</p><button className="button button-dark" onClick={progress.retry} type="button">Retry progress check</button><Link className="text-link" href={course.lessonPath}>Return to the lesson</Link></div></main>;
  }

  if (!progress.isComplete) {
    return <main className="inner-page"><div className="inner-content narrow"><p className="section-kicker">Locked until the lesson is complete</p><h1>Read each page<br /><em>to unlock practice.</em></h1><p className="inner-lede">Finish all {course.slideCount} pages in {course.title} before opening {activityName}. Your progress is saved when you are signed in; guests start over in a new tab session.</p><Link className="button button-dark" href={course.lessonPath}>Continue the lesson <span aria-hidden="true">&#8594;</span></Link></div></main>;
  }

  return children;
}
