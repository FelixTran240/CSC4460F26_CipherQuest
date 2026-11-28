import { NextResponse } from "next/server";
import { createSession, hashPassword, maximumPasswordLength, minimumPasswordLength } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid JSON request." }, { status: 400 });
  }
  const displayName = typeof body.displayName === "string" ? body.displayName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const gradeBand = typeof body.gradeBand === "string" ? body.gradeBand.trim() : "";

  if (displayName.length < 2 || displayName.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < minimumPasswordLength || password.length > maximumPasswordLength || !gradeBand || gradeBand.length > 40) {
    return NextResponse.json({ error: `Enter a name, valid email, grade, and password between ${minimumPasswordLength} and ${maximumPasswordLength} characters.` }, { status: 400 });
  }

  try {
    const student = await prisma.student.create({ data: { displayName, email, passwordHash: hashPassword(password), gradeBand } });
    await createSession(student.id);
    return NextResponse.json({ student: { id: student.id, displayName: student.displayName, email: student.email, gradeBand: student.gradeBand } }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("Unique constraint")) return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });
    console.error("Student registration failed", error);
    return NextResponse.json({ error: "Unable to create the account." }, { status: 500 });
  }
}