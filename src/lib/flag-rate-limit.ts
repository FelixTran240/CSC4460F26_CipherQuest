import { createHmac } from "node:crypto";

export const flagRateLimitWindowMs = 15 * 60 * 1000;
export const flagRateLimitMaximumAttempts = 10;
const flagRateLimitRetentionMs = 24 * 60 * 60 * 1000;

function hashRateLimitIdentity(identity: string, secret: string) {
  return createHmac("sha256", secret).update(identity).digest("hex");
}

export function getAccountFlagRateLimitKey(studentId: string, secret: string) {
  return hashRateLimitIdentity(`student:${studentId}`, secret);
}

export function getFlagRateLimitBucketKeys(
  request: Request,
  studentId: string | null,
  secret: string,
) {
  const identities = new Set<string>();
  const clientIp =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim();

  if (clientIp) identities.add(`ip:${clientIp}`);
  if (studentId) identities.add(`student:${studentId}`);

  return [...identities].map((identity) => hashRateLimitIdentity(identity, secret));
}

export async function recordFlagRateLimitAttempt(
  challengeSlug: string,
  bucketKeys: string[],
  now = new Date(),
) {
  if (bucketKeys.length === 0) throw new Error("No rate-limit identity is available.");
  const { prisma } = await import("@/lib/prisma");

  const windowStart = new Date(
    Math.floor(now.getTime() / flagRateLimitWindowMs) * flagRateLimitWindowMs,
  );
  await prisma.flagRateLimit.deleteMany({
    where: { windowStart: { lt: new Date(now.getTime() - flagRateLimitRetentionMs) } },
  });
  const buckets = await Promise.all(
    bucketKeys.map((bucketKey) =>
      prisma.flagRateLimit.upsert({
        where: {
          bucketKey_challengeSlug_windowStart: {
            bucketKey,
            challengeSlug,
            windowStart,
          },
        },
        update: { attempts: { increment: 1 } },
        create: { bucketKey, challengeSlug, windowStart, attempts: 1 },
        select: { attempts: true },
      }),
    ),
  );

  return buckets.some((bucket) => bucket.attempts > flagRateLimitMaximumAttempts);
}
