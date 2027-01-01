import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  const { id } = await context.params;
  const weldId = Number(id);
  if (!Number.isInteger(weldId) || weldId <= 0) {
    return NextResponse.json({ error: "Weld log not found." }, { status: 404 });
  }

  const result = getDb()
    .prepare("DELETE FROM weld_logs WHERE id = ? AND user_id = ?")
    .run(weldId, user.id);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Weld log not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
