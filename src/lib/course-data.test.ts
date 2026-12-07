import { describe, expect, it } from "vitest";
import { courseAlignment } from "./course-alignment";
import { challengeData } from "./challenge-data";
import { courseData, getCourse } from "./course-data";

describe("course catalog", () => {
  it("keeps every course internally complete", () => {
    for (const course of courseData) {
      expect(course.lessonPath).toMatch(/^\/courses\/.+/);
      expect(course.quizPath).toMatch(/^\/courses\/.+\/quiz$/);
      expect(course.challengeSlug).toBeTruthy();
      expect(course.slideCount).toBeGreaterThan(0);
      expect(course.activityTitle).toBeTruthy();
      expect(course.points).toBeGreaterThan(0);
      expect(course.learningObjective.trim().length).toBeGreaterThan(20);
      expect(courseAlignment[course.slug]).toEqual(
        expect.objectContaining({
          cyberOrg: expect.any(String),
          csta: expect.any(String),
          rationale: expect.any(String),
        }),
      );
    }
  });

  it("keeps challenge metadata derived from the matching course", () => {
    expect(challengeData).toHaveLength(courseData.length);
    for (const course of courseData) {
      const challenge = challengeData.find((item) => item.slug === course.challengeSlug);
      expect(challenge).toMatchObject({
        title: course.title,
        category: course.topic,
        gradeBand: course.grade,
        coursePath: course.lessonPath,
        challengePath: `/challenges/${course.challengeSlug}`,
      });
    }
  });

  it("returns a course by slug and rejects unknown slugs", () => {
    expect(getCourse("multi-factor-authentication").activityTitle).toBe("MFA Shield");
    expect(() => getCourse("does-not-exist")).toThrow("Unknown course: does-not-exist");
  });

  it("registers the Grade 6 network module in the learning catalog", () => {
    expect(getCourse("networks")).toMatchObject({
      title: "Network journeys",
      grade: "6",
      topic: "Networks and the internet",
      lessonPath: "/courses/networks",
      quizPath: "/courses/networks/quiz",
      challengeSlug: "packet-path",
    });
  });
});
