import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  const { id } = await context.params;
  const certId = Number(id);
  if (!Number.isInteger(certId) || certId <= 0) {
    return NextResponse.json({ error: "Certification not found." }, { status: 404 });
  }

  const result = getDb()
    .prepare("DELETE FROM certifications WHERE id = ? AND user_id = ?")
    .run(certId, user.id);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Certification not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
