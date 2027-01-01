import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { parseWeldInput } from "@/lib/continuityInput";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseWeldInput(user.id, data);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  const v = parsed.value;

  const result = getDb()
    .prepare(
      `INSERT INTO weld_logs
        (user_id, cert_id, performed_on, company, project, wps_number, process, position,
         filler, base_metal, thickness, joint_type, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      user.id,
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
    );

  return NextResponse.json(
    { weld: { id: Number(result.lastInsertRowid) }, message: "Weld logged." },
    { status: 201 },
  );
}
