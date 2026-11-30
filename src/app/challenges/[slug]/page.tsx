import { notFound } from "next/navigation";
import CourseworkGate from "@/app/courses/_components/coursework-gate";
import ChallengeActivity from "./challenge-activity";
import { courseData } from "@/lib/course-data";

export default async function ChallengePage({ params }: PageProps<"/challenges/[slug]">) {
  const { slug } = await params;
  const course = courseData.find((item) => item.challengeSlug === slug);
  if (!course) notFound();

  return (
    <CourseworkGate courseSlug={course.slug} activityName="the challenge">
      <ChallengeActivity slug={slug} />
    </CourseworkGate>
  );
}
