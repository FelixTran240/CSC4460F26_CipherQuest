import { NextResponse } from "next/server";
import {
  destroySession,
  getCurrentStudent,
  maximumPasswordLength,
  minimumPasswordLength,
  verifyPassword,
} from "@/lib/auth";
import { getAccountFlagRateLimitKey } from "@/lib/flag-rate-limit";
import { isSameOriginRequest, readLimitedRequestBody } from "@/lib/request-safety";
import { prisma } from "@/lib/prisma";

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Account deletion must come from this site." }, { status: 403 });
  }

  let rawBody: string | null;
  try {
    rawBody = await readLimitedRequestBody(request, 1024);
  } catch (error) {
    console.error("Could not read account deletion request", error);
    return NextResponse.json({ error: "Unable to process the deletion request." }, { status: 400 });
  }
  if (rawBody === null) {
    return NextResponse.json({ error: "Deletion request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid deletion request." }, { status: 400 });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid deletion request." }, { status: 400 });
  }

  const password = "password" in body ? body.password : undefined;
  const confirmation = "confirmation" in body ? body.confirmation : undefined;
  if (
    Object.keys(body).length !== 2 ||
    typeof password !== "string" ||
    password.length < minimumPasswordLength ||
    password.length > maximumPasswordLength ||
    confirmation !== "DELETE"
  ) {
    return NextResponse.json({ error: "Enter your password and type DELETE to confirm." }, { status: 400 });
  }

  let student;
  try {
    student = await getCurrentStudent();
  } catch (error) {
    console.error("Account deletion session lookup failed", error);
    return NextResponse.json({ error: "Could not verify the account. Try again later." }, { status: 503 });
  }
  if (!student) return NextResponse.json({ error: "Sign in again before deleting your account." }, { status: 401 });
  if (!verifyPassword(password, student.passwordHash)) {
    return NextResponse.json({ error: "Password is incorrect." }, { status: 401 });
  }

  try {
    const rateLimitSecret = process.env.FLAG_RATE_LIMIT_SECRET;
    await prisma.$transaction(async (transaction) => {
      if (rateLimitSecret && rateLimitSecret.length >= 32) {
        await transaction.flagRateLimit.deleteMany({
          where: { bucketKey: getAccountFlagRateLimitKey(student.id, rateLimitSecret) },
        });
      }
      await transaction.student.delete({ where: { id: student.id } });
    });
    await destroySession();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Student account deletion failed", error);
    return NextResponse.json({ error: "Unable to delete the account right now." }, { status: 500 });
  }
}
