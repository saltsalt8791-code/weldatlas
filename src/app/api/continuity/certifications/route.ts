import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { parseCertificationForm } from "@/lib/continuityInput";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = await parseCertificationForm(form);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  const v = parsed.value;

  const result = getDb()
    .prepare(
      `INSERT INTO certifications
        (user_id, title, cert_number, issuing_body, process, positions, issue_date, expires_at,
         continuity_months, notes, file_name, file_mime, file_size, file_data)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      user.id,
      v.title,
      v.certNumber,
      v.issuingBody,
      v.process,
      v.positions,
      v.issueDate,
      v.expiresAt,
      v.continuityMonths,
      v.notes,
      v.file?.name ?? null,
      v.file?.mime ?? null,
      v.file?.size ?? null,
      v.file?.data ?? null,
    );

  return NextResponse.json(
    { certification: { id: Number(result.lastInsertRowid) }, message: "Certification saved." },
    { status: 201 },
  );
}
