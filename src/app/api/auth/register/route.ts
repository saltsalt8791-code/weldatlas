import { NextResponse } from "next/server";
import { getDb, type UserRow } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { createSession, sessionCookieOptions, SESSION_COOKIE, validateEmail, validatePassword } from "@/lib/auth";
import { claimPendingMembership } from "@/lib/membership";

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim().toLowerCase();
  const password = String(data.password ?? "");

  if (name.length < 2 || name.length > 60) {
    return NextResponse.json({ error: "Enter your name (2 to 60 characters)." }, { status: 400 });
  }
  const emailError = validateEmail(email);
  if (emailError) return NextResponse.json({ error: emailError }, { status: 400 });
  const passwordError = validatePassword(password);
  if (passwordError) return NextResponse.json({ error: passwordError }, { status: 400 });

  const db = getDb();
  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return NextResponse.json({ error: "An account with this email already exists. Log in instead." }, { status: 409 });
  }

  const result = db
    .prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'user')")
    .run(email, name, hashPassword(password));

  const userId = Number(result.lastInsertRowid);
  claimPendingMembership(userId, email);
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as UserRow;
  const { token, expires } = createSession(userId);
  const res = NextResponse.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } }, { status: 201 });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions(expires));
  return res;
}
