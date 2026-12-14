import { describe, expect, it } from "vitest";
import {
  evaluateChallengeChoice,
  evaluateChallengeFlag,
  getChallengeFlagEnvironmentVariable,
  getChallengeActivity,
  isValidChallengeFlag,
  maximumFlagLength,
} from "./challenge-activity";

describe("challenge activities", () => {
  it("provides an answer and learning explanation for every course challenge", () => {
    for (const slug of ["password-pantry", "helpful-stranger", "second-lock", "packet-path", "hash-hunt"]) {
      const activity = getChallengeActivity(slug);
      expect(activity?.choices.length).toBeGreaterThan(1);
      expect(activity?.flagClue).toEqual(expect.any(String));
      expect(activity && evaluateChallengeChoice(slug, activity.correctChoice)).toMatchObject({
        correct: true,
        explanation: expect.any(String),
      });
    }
  });

  it("keeps expected flag values out of public challenge activity content", () => {
    const activity = getChallengeActivity("helpful-stranger");
    expect(JSON.stringify(activity)).not.toContain("CQ{pause_inspect_act}");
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

  it("accepts the lesson flag for every challenge", () => {
    const flags = [
      ["password-pantry", "CQ{test_password_pantry}"],
      ["helpful-stranger", "CQ{test_helpful_stranger}"],
      ["second-lock", "CQ{test_second_lock}"],
      ["packet-path", "CQ{test_packet_path}"],
      ["hash-hunt", "CQ{test_hash_hunt}"],
    ] as const;

    expect(getChallengeFlagEnvironmentVariable("password-pantry")).toBe(
      "CIPHERQUEST_FLAG_PASSWORD_PANTRY",
    );
    for (const [, flag] of flags) {
      expect(evaluateChallengeFlag(flag, flag)).toMatchObject({
        correct: true,
        explanation: expect.any(String),
      });
    }
  });

  it("rejects malformed, oversized, and unknown challenge flags", () => {
    expect(isValidChallengeFlag("CQ{pause_inspect_act}")).toBe(true);
    expect(isValidChallengeFlag("cq{pause_inspect_act}")).toBe(false);
    expect(isValidChallengeFlag("CQ{has spaces}")).toBe(false);
    expect(isValidChallengeFlag(`CQ{${"a".repeat(maximumFlagLength)}}`)).toBe(false);
    expect(isValidChallengeFlag(`CQ{${"a".repeat(48)}}`)).toBe(true);
    const incorrectResult = evaluateChallengeFlag(
      "CQ{wrong_but_well_formed}",
      "CQ{test_helpful_stranger}",
    );
    expect(incorrectResult).toMatchObject({
      correct: false,
      explanation: expect.any(String),
    });
    expect(incorrectResult?.explanation).not.toContain("test_helpful_stranger");
  });
});
