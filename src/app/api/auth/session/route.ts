import { NextResponse } from "next/server";
import { destroySession, getCurrentStudent } from "@/lib/auth";

export async function GET() {
  const student = await getCurrentStudent();
  return NextResponse.json({ student: student ? { id: student.id, displayName: student.displayName, email: student.email, gradeBand: student.gradeBand } : null });
}

export async function DELETE() {
  await destroySession();
  return NextResponse.json({ ok: true });
}