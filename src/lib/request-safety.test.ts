import { describe, expect, it } from "vitest";
import { isSameOriginRequest, readLimitedRequestBody } from "./request-safety";

describe("same-origin request validation", () => {
  it("allows same-origin requests when the app URL uses a different internal host", () => {
    const request = new Request("http://localhost:3000/api/challenges", {
      headers: {
        host: "127.0.0.1:3000",
        origin: "http://127.0.0.1:3000",
      },
    });

    expect(isSameOriginRequest(request)).toBe(true);
  });

  it("uses forwarded host and protocol values behind a proxy", () => {
    const request = new Request("http://internal:3000/api/challenges", {
      headers: {
        host: "internal:3000",
        origin: "https://cipherquest.example",
        "x-forwarded-host": "cipherquest.example",
        "x-forwarded-proto": "https",
      },
    });

    expect(isSameOriginRequest(request)).toBe(true);
  });

  it("rejects foreign, missing, and malformed origins", () => {
    const requestWithOrigin = (origin?: string) =>
      new Request("http://localhost:3000/api/challenges", {
        headers: {
          host: "localhost:3000",
          ...(origin === undefined ? {} : { origin }),
        },
      });

    expect(isSameOriginRequest(requestWithOrigin("https://attacker.example"))).toBe(false);
    expect(isSameOriginRequest(requestWithOrigin())).toBe(false);
    expect(isSameOriginRequest(requestWithOrigin("not-an-origin"))).toBe(false);
  });
});

describe("limited request body reader", () => {
  it("reads a body within the byte limit", async () => {
    const request = new Request("http://localhost/api/challenges", {
      method: "POST",
      body: JSON.stringify({ flag: "CQ{safe_submission}" }),
    });

    await expect(readLimitedRequestBody(request, 1024)).resolves.toBe(
      JSON.stringify({ flag: "CQ{safe_submission}" }),
    );
  });

  it("rejects oversized UTF-8 request bodies before fully reading them", async () => {
    const request = new Request("http://localhost/api/challenges", {
      method: "POST",
      body: "é".repeat(513),
    });

    await expect(readLimitedRequestBody(request, 1024)).resolves.toBeNull();
  });
});
