import { describe, expect, it } from "vitest";
import { quizPassed, quizPassThreshold, validateQuizAttempt } from "./quiz-validation";

describe("quiz attempt validation", () => {
  it("normalizes valid numeric input", () => {
    const result = validateQuizAttempt({ slug: "second-lock", score: 6.4, maxScore: 8.2, answers: [0, 1, 2] });
    expect(result?.score).toBe(6);
    expect(result?.maxScore).toBe(8);
    expect(result?.answers).toEqual([0, 1, 2]);
    expect(result?.challenge.slug).toBe("second-lock");
  });

  it.each([
    ["unknown challenge", { slug: "missing", score: 1, maxScore: 2, answers: [0] }],
    ["negative score", { slug: "second-lock", score: -1, maxScore: 2, answers: [0] }],
    ["score above maximum", { slug: "second-lock", score: 3, maxScore: 2, answers: [0] }],
    ["non-integer answer", { slug: "second-lock", score: 1, maxScore: 2, answers: [0, "1"] }],
    ["missing answers", { slug: "second-lock", score: 1, maxScore: 2, answers: null }],
  ])("rejects %s", (_label, input) => {
    expect(validateQuizAttempt(input)).toBeNull();
  });
});

describe("quiz passing rules", () => {
  it("uses the stricter threshold for Social Engineering", () => {
    expect(quizPassThreshold("helpful-stranger")).toBe(0.8);
    expect(quizPassed("helpful-stranger", 7, 8)).toBeTruthy();
    expect(quizPassed("helpful-stranger", 6, 8)).toBeFalsy();
  });

  it("uses the standard threshold for the other courses", () => {
    expect(quizPassThreshold("second-lock")).toBe(0.75);
    expect(quizPassed("second-lock", 6, 8)).toBeTruthy();
    expect(quizPassed("hash-hunt", 5, 8)).toBeFalsy();
  });
});
