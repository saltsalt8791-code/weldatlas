import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getCertification, isProcess, isValidDateStr, todayStr } from "@/lib/continuity";

export const runtime = "nodejs";

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const performedOn = text(data.performedOn);
  if (!isValidDateStr(performedOn)) {
    return NextResponse.json({ error: "Enter the date you made the weld." }, { status: 400 });
  }
  if (performedOn > todayStr()) {
    return NextResponse.json({ error: "The weld date cannot be in the future." }, { status: 400 });
  }

  let certId: number | null = null;
  let defaultProcess = "";
  if (data.certId !== null && data.certId !== undefined && data.certId !== "") {
    const parsed = Number(data.certId);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      return NextResponse.json({ error: "Pick a certification from your list." }, { status: 400 });
    }
    const cert = getCertification(user.id, parsed);
    if (!cert) {
      return NextResponse.json({ error: "Pick a certification from your list." }, { status: 400 });
    }
    certId = cert.id;
    defaultProcess = cert.process;
  }

  const process = text(data.process) || defaultProcess;
  if (!isProcess(process)) {
    return NextResponse.json({ error: "Pick a welding process from the list." }, { status: 400 });
  }

  const position = text(data.position);
  const company = text(data.company);
  const project = text(data.project);
  const wpsNumber = text(data.wpsNumber);
  const filler = text(data.filler);
  const baseMetal = text(data.baseMetal);
  const thickness = text(data.thickness);
  const jointType = text(data.jointType);
  const notes = text(data.notes);

  const limits: [string, string, number][] = [
    ["position", position, 80],
    ["company", company, 120],
    ["project", project, 150],
    ["WPS number", wpsNumber, 80],
    ["filler", filler, 120],
    ["base metal", baseMetal, 120],
    ["thickness", thickness, 60],
    ["joint type", jointType, 80],
    ["notes", notes, 600],
  ];
  for (const [name, value, max] of limits) {
    if (value.length > max) {
      return NextResponse.json({ error: `The ${name} field is too long (max ${max}).` }, { status: 400 });
    }
  }

  const result = getDb()
    .prepare(
      `INSERT INTO weld_logs
        (user_id, cert_id, performed_on, company, project, wps_number, process, position,
         filler, base_metal, thickness, joint_type, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      user.id,
      certId,
      performedOn,
      company || null,
      project || null,
      wpsNumber || null,
      process,
      position || null,
      filler || null,
      baseMetal || null,
      thickness || null,
      jointType || null,
      notes || null,
    );

  return NextResponse.json(
    { weld: { id: Number(result.lastInsertRowid) }, message: "Weld logged." },
    { status: 201 },
  );
}
