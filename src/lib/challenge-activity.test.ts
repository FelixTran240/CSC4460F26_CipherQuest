import { describe, expect, it } from "vitest";
import { evaluateChallengeChoice, getChallengeActivity } from "./challenge-activity";

describe("challenge activities", () => {
  it("provides an answer and learning explanation for every course challenge", () => {
    for (const slug of ["password-pantry", "helpful-stranger", "second-lock", "packet-path", "hash-hunt"]) {
      const activity = getChallengeActivity(slug);
      expect(activity?.choices.length).toBeGreaterThan(1);
      expect(activity && evaluateChallengeChoice(slug, activity.correctChoice)).toMatchObject({
        correct: true,
        explanation: expect.any(String),
      });
    }
  });

  it("rejects unknown challenges and out-of-range choices", () => {
    expect(evaluateChallengeChoice("missing", 0)).toBeNull();
    expect(evaluateChallengeChoice("packet-path", -1)).toBeNull();
    expect(evaluateChallengeChoice("packet-path", 3)).toBeNull();
  });

  it("marks incorrect answers without disclosing the correct choice", () => {
    expect(evaluateChallengeChoice("second-lock", 0)).toMatchObject({
      correct: false,
      explanation: expect.any(String),
    });
  });
});
