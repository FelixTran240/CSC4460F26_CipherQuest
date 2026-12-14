import { describe, expect, it } from "vitest";
import {
  getAccountFlagRateLimitKey,
  getFlagRateLimitBucketKeys,
} from "./flag-rate-limit";

describe("flag rate-limit identities", () => {
  it("uses stable keyed hashes instead of storing a raw address", () => {
    const request = new Request("https://cipherquest.example/api/challenges", {
      headers: { "x-real-ip": "203.0.113.8" },
    });
    const keys = getFlagRateLimitBucketKeys(request, null, "a-secret-key-with-at-least-32-characters");

    expect(keys).toHaveLength(1);
    expect(keys[0]).not.toContain("203.0.113.8");
    expect(getFlagRateLimitBucketKeys(request, null, "a-secret-key-with-at-least-32-characters")).toEqual(keys);
    expect(getFlagRateLimitBucketKeys(request, null, "a-different-secret-key-with-32-characters")).not.toEqual(keys);
  });

  it("combines IP and account limits and supports account-only requests", () => {
    const request = new Request("https://cipherquest.example/api/challenges", {
      headers: { "x-forwarded-for": "203.0.113.8, 10.0.0.1" },
    });
    const secret = "a-secret-key-with-at-least-32-characters";
    const keys = getFlagRateLimitBucketKeys(request, "student-123", secret);

    expect(keys).toHaveLength(2);
    expect(keys).toContain(getAccountFlagRateLimitKey("student-123", secret));
    expect(getFlagRateLimitBucketKeys(new Request("https://cipherquest.example"), "student-123", secret)).toEqual([
      getAccountFlagRateLimitKey("student-123", secret),
    ]);
  });

  it("does not create an anonymous bucket without a trusted client address", () => {
    const request = new Request("https://cipherquest.example/api/challenges");
    expect(
      getFlagRateLimitBucketKeys(request, null, "a-secret-key-with-at-least-32-characters"),
    ).toEqual([]);
  });
});
