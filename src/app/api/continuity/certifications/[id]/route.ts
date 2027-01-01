import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { parseCertificationForm } from "@/lib/continuityInput";

export const runtime = "nodejs";

function parseId(id: string): number | null {
  const n = Number(id);
  return Number.isInteger(n) && n > 0 ? n : null;
}

/** Edit a certification. A new file replaces the old one; removeFile=1 clears it. */
export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  const { id } = await context.params;
  const certId = parseId(id);
  if (!certId) return NextResponse.json({ error: "Certification not found." }, { status: 404 });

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

  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM certifications WHERE id = ? AND user_id = ?")
    .get(certId, user.id);
  if (!existing) {
    return NextResponse.json({ error: "Certification not found." }, { status: 404 });
  }

  if (v.file) {
    db.prepare(
      `UPDATE certifications SET
         title = ?, cert_number = ?, issuing_body = ?, process = ?, positions = ?,
         issue_date = ?, expires_at = ?, continuity_months = ?, notes = ?,
         file_name = ?, file_mime = ?, file_size = ?, file_data = ?
       WHERE id = ? AND user_id = ?`,
    ).run(
      v.title,
      v.certNumber,
      v.issuingBody,
      v.process,
      v.positions,
      v.issueDate,
      v.expiresAt,
      v.continuityMonths,
      v.notes,
      v.file.name,
      v.file.mime,
      v.file.size,
      v.file.data,
      certId,
      user.id,
    );
  } else if (v.removeFile) {
    db.prepare(
      `UPDATE certifications SET
         title = ?, cert_number = ?, issuing_body = ?, process = ?, positions = ?,
         issue_date = ?, expires_at = ?, continuity_months = ?, notes = ?,
         file_name = NULL, file_mime = NULL, file_size = NULL, file_data = NULL
       WHERE id = ? AND user_id = ?`,
    ).run(
      v.title,
      v.certNumber,
      v.issuingBody,
      v.process,
      v.positions,
      v.issueDate,
      v.expiresAt,
      v.continuityMonths,
      v.notes,
      certId,
      user.id,
    );
  } else {
    db.prepare(
      `UPDATE certifications SET
         title = ?, cert_number = ?, issuing_body = ?, process = ?, positions = ?,
         issue_date = ?, expires_at = ?, continuity_months = ?, notes = ?
       WHERE id = ? AND user_id = ?`,
    ).run(
      v.title,
      v.certNumber,
      v.issuingBody,
      v.process,
      v.positions,
      v.issueDate,
      v.expiresAt,
      v.continuityMonths,
      v.notes,
      certId,
      user.id,
    );
  }

  return NextResponse.json({ certification: { id: certId }, message: "Certification updated." });
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  const { id } = await context.params;
  const certId = parseId(id);
  if (!certId) {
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
