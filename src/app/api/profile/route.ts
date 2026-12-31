import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb, type UserRow } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import {
  createSession,
  getCurrentUser,
  sessionCookieOptions,
  SESSION_COOKIE,
  validatePassword,
} from "@/lib/auth";

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const db = getDb();
  const row = db.prepare("SELECT * FROM users WHERE id = ?").get(user.id) as UserRow | undefined;
  if (!row) return NextResponse.json({ error: "Account not found." }, { status: 404 });

  const name = data.name !== undefined ? String(data.name).trim() : row.name;
  if (name.length < 2 || name.length > 60) {
    return NextResponse.json({ error: "Enter your name (2 to 60 characters)." }, { status: 400 });
  }

  const newPassword = data.newPassword ? String(data.newPassword) : "";
  if (newPassword) {
    const currentPassword = String(data.currentPassword ?? "");
    if (!verifyPassword(currentPassword, row.password_hash)) {
      return NextResponse.json({ error: "Current password is not correct." }, { status: 400 });
    }
    const error = validatePassword(newPassword);
    if (error) return NextResponse.json({ error }, { status: 400 });
    db.prepare("UPDATE users SET name = ?, password_hash = ? WHERE id = ?").run(
      name,
      hashPassword(newPassword),
      user.id,
    );
    // Sign out other sessions after a password change.
    const store = await cookies();
    const currentToken = store.get(SESSION_COOKIE)?.value;
    db.prepare("DELETE FROM sessions WHERE user_id = ? AND token != ?").run(user.id, currentToken ?? "");
    const { token, expires } = createSession(user.id);
    const res = NextResponse.json({ user: { id: row.id, email: row.email, name, role: row.role } });
    res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions(expires));
    return res;
  }

  db.prepare("UPDATE users SET name = ? WHERE id = ?").run(name, user.id);
  return NextResponse.json({ user: { id: row.id, email: row.email, name, role: row.role } });
}
