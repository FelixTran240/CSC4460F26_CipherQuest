import { describe, expect, it } from "vitest";
import { quizPassed, quizPassThreshold, validateQuizAttempt } from "./quiz-validation";

describe("quiz attempt validation", () => {
  it("calculates a valid attempt using the server answer key", () => {
    const result = validateQuizAttempt({ slug: "second-lock", score: 8, maxScore: 8, answers: [0, 1, 2, 0, 1, 2, 0, 1] });
    expect(result?.score).toBe(4);
    expect(result?.maxScore).toBe(8);
    expect(result?.answers).toEqual([0, 1, 2, 0, 1, 2, 0, 1]);
    expect(result?.challenge.slug).toBe("second-lock");
  });

  it.each([
    ["unknown challenge", { slug: "missing", answers: [0] }],
    ["too few answers", { slug: "second-lock", answers: [0] }],
    ["non-integer answer", { slug: "second-lock", answers: [0, 1, "2", 0, 1, 2, 0, 1] }],
    ["out-of-range answer", { slug: "second-lock", answers: [0, 1, 2, 0, 1, 2, 0, 3] }],
    ["missing answers", { slug: "second-lock", answers: null }],
  ])("rejects %s", (_label, input) => {
    expect(validateQuizAttempt(input)).toBeNull();
  });

  it("calculates score from server-owned answers instead of the submitted score", () => {
    const result = validateQuizAttempt({
      slug: "packet-path",
      score: 6,
      maxScore: 6,
      answers: [0, 0, 0, 0, 0, 0],
    });
    expect(result).toMatchObject({ score: 2, maxScore: 6 });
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
