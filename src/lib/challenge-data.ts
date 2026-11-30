import { courseData } from "./course-data";

export const challengeData = courseData.map((course) => ({
  slug: course.challengeSlug,
  title: course.title,
  category: course.topic,
  gradeBand: course.grade,
  difficulty: course.difficulty,
  points: course.points,
  description: course.description,
  coursePath: course.lessonPath,
  challengePath: `/challenges/${course.challengeSlug}`,
}));