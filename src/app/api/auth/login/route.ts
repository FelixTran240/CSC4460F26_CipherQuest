import { NextResponse } from "next/server";
import { createSession, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid JSON request." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password) return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  try {
    const student = await prisma.student.findUnique({ where: { email } });
    if (!student || !verifyPassword(password, student.passwordHash)) return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    await createSession(student.id);
    return NextResponse.json({ student: { id: student.id, displayName: student.displayName, email: student.email, gradeBand: student.gradeBand } });
  } catch (error) {
    console.error("Student login failed", error);
    return NextResponse.json({ error: "Unable to sign in right now. Check the database setup and try again." }, { status: 503 });
  }
}