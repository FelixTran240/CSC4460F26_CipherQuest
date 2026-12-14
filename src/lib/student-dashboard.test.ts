import { describe, expect, it } from "vitest";
import {
  getNextLearningStep,
  getTopicsToReview,
  type DashboardCourse,
} from "./student-dashboard";

const courses: DashboardCourse[] = [
  {
    slug: "passwords",
    title: "Password power",
    topic: "Passwords",
    grade: "2",
    lessonPath: "/courses/passwords",
    quizPath: "/courses/passwords/quiz",
    challengeSlug: "password-pantry",
    completedSlides: 0,
    totalSlides: 10,
  },
  {
    slug: "social-engineering",
    title: "Social engineering",
    topic: "Suspicious messages",
    grade: "4",
    lessonPath: "/courses/social-engineering",
    quizPath: "/courses/social-engineering/quiz",
    challengeSlug: "helpful-stranger",
    completedSlides: 13,
    totalSlides: 13,
  },
];

describe("student dashboard recommendations", () => {
  it("recommends continuing an unfinished lesson first", () => {
    expect(getNextLearningStep(courses, [], [])).toMatchObject({
      stage: "lesson",
      href: "/courses/passwords",
    });
  });

  it("moves from a completed lesson to its quiz and then its challenge", () => {
    const firstCourse = { ...courses[0], completedSlides: 10 };
    const courseList = [firstCourse, courses[1]];

    expect(getNextLearningStep(courseList, [], [])).toMatchObject({
      stage: "quiz",
      href: "/courses/passwords/quiz",
    });

    const quizPassed = [{ passed: true, challenge: { slug: "password-pantry" } }];
    expect(getNextLearningStep(courseList, quizPassed, [])).toMatchObject({
      stage: "challenge",
      href: "/challenges/password-pantry",
    });

    const challengeComplete = [{ completed: true, challenge: { slug: "password-pantry" } }];
    expect(getNextLearningStep(courseList, quizPassed, challengeComplete)).toMatchObject({
      course: { slug: "social-engineering" },
      stage: "quiz",
    });
  });

  it("surfaces failed topics until a quiz passes or challenge completes", () => {
    const topics = getTopicsToReview(
      courses,
      [{ passed: false, challenge: { slug: "password-pantry" } }],
      [{ correct: false, challenge: { slug: "password-pantry" } }],
      [],
    );
    expect(topics).toMatchObject([
      { course: { slug: "passwords" }, reasons: ["quiz", "challenge"] },
    ]);

    expect(
      getTopicsToReview(
        courses,
        [
          { passed: false, challenge: { slug: "password-pantry" } },
          { passed: true, challenge: { slug: "password-pantry" } },
        ],
        [{ correct: false, challenge: { slug: "password-pantry" } }],
        [{ completed: true, challenge: { slug: "password-pantry" } }],
      ),
    ).toEqual([]);
  });
});
