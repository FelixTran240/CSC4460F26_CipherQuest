import { cookies } from "next/headers";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";

const sessionCookie = "cipherquest_session";
const sessionDuration = 1000 * 60 * 60 * 24 * 30;
export const minimumPasswordLength = 8;
export const maximumPasswordLength = 128;

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derivedKey}`;
}

export function verifyPassword(password: string, storedHash: string) {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key || !/^[0-9a-f]{32}$/i.test(salt) || !/^[0-9a-f]{128}$/i.test(key)) return false;
  try {
    const derivedKey = scryptSync(password, salt, 64);
    const storedKey = Buffer.from(key, "hex");
    return timingSafeEqual(storedKey, derivedKey);
  } catch {
    return false;
  }
}

export async function createSession(studentId: string) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + sessionDuration);
  await prisma.session.create({ data: { tokenHash: hashToken(token), studentId, expiresAt } });
  const cookieStore = await cookies();
  cookieStore.set(sessionCookie, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", expires: expiresAt, path: "/" });
}

export async function getCurrentStudent() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookie)?.value;
  if (!token) return null;
  const session = await prisma.session.findFirst({ where: { tokenHash: hashToken(token), expiresAt: { gt: new Date() } }, include: { student: true } });
  return session?.student ?? null;
}

export async function destroySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookie)?.value;
  if (token) await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  cookieStore.delete(sessionCookie);
}