import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { parseWeldInput } from "@/lib/continuityInput";

export const runtime = "nodejs";

function parseId(id: string): number | null {
  const n = Number(id);
  return Number.isInteger(n) && n > 0 ? n : null;
}

/** Edit a weld log entry. */
export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  const { id } = await context.params;
  const weldId = parseId(id);
  if (!weldId) return NextResponse.json({ error: "Weld log not found." }, { status: 404 });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM weld_logs WHERE id = ? AND user_id = ?")
    .get(weldId, user.id);
  if (!existing) {
    return NextResponse.json({ error: "Weld log not found." }, { status: 404 });
  }

  const parsed = parseWeldInput(user.id, data);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  const v = parsed.value;

  db.prepare(
    `UPDATE weld_logs SET
       cert_id = ?, performed_on = ?, company = ?, project = ?, wps_number = ?, process = ?,
       position = ?, filler = ?, base_metal = ?, thickness = ?, joint_type = ?, notes = ?
     WHERE id = ? AND user_id = ?`,
  ).run(
    v.certId,
    v.performedOn,
    v.company,
    v.project,
    v.wpsNumber,
    v.process,
    v.position,
    v.filler,
    v.baseMetal,
    v.thickness,
    v.jointType,
    v.notes,
    weldId,
    user.id,
  );

  return NextResponse.json({ weld: { id: weldId }, message: "Weld log updated." });
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  const { id } = await context.params;
  const weldId = parseId(id);
  if (!weldId) return NextResponse.json({ error: "Weld log not found." }, { status: 404 });

  const result = getDb()
    .prepare("DELETE FROM weld_logs WHERE id = ? AND user_id = ?")
    .run(weldId, user.id);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Weld log not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
