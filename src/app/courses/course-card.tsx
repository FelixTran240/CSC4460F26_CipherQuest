"use client";

import Link from "next/link";
import useLessonProgress from "./_components/use-lesson-progress";

type CourseCardProps = { topic: string; index: number; href: string; color: string; courseSlug: string; slideCount: number };

export default function CourseCard({ topic, index, href, color, courseSlug, slideCount }: CourseCardProps) {
  const progress = useLessonProgress(courseSlug, slideCount);
  const percentage = Math.floor((progress.completedSlideIndexes.length / slideCount) * 100);

  return <Link className={`topic-card topic-card-link ${color}`} href={href}><span>0{index + 1}</span><h3>{topic}</h3><div className="course-progress"><div><small>{progress.loading ? "Loading progress" : `${progress.completedSlideIndexes.length}/${slideCount} pages · ${percentage}%`}</small><strong>{progress.isComplete ? "Complete" : "In progress"}</strong></div><span className="course-progress-track"><i style={{ width: `${percentage}%` }} /></span></div><p>Open lesson <span aria-hidden="true">&#8599;</span></p></Link>;
}