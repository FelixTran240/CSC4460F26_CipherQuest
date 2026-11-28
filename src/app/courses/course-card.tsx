"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CourseCardProps = { topic: string; index: number; href: string; color: string };

export default function CourseCard({ topic, index, href, color }: CourseCardProps) {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    fetch("/api/course-progress").then(async (response) => {
      if (!response.ok) return;
      const data = await response.json();
      const course = data.courses.find((item: { topic: string; percentage: number }) => item.topic === topic);
      if (course) setPercentage(course.percentage);
    });
  }, [topic]);

  return <Link className={`topic-card topic-card-link ${color}`} href={href}><span>0{index + 1}</span><h3>{topic}</h3><div className="course-progress"><div><small>{percentage}% complete</small><strong>{percentage === 100 ? "Complete" : "In progress"}</strong></div><span className="course-progress-track"><i style={{ width: `${percentage}%` }} /></span></div><p>Open lesson <span aria-hidden="true">&#8599;</span></p></Link>;
}