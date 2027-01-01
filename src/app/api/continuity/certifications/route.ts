import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import {
  CERT_FILE_TYPES,
  DEFAULT_CONTINUITY_MONTHS,
  MAX_CERT_FILE_BYTES,
  MAX_CONTINUITY_MONTHS,
  MIN_CONTINUITY_MONTHS,
  cleanFileName,
  isProcess,
  isValidDateStr,
} from "@/lib/continuity";

export const runtime = "nodejs";

const EXT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

function resolveMime(file: File): string | null {
  if (file.type && CERT_FILE_TYPES[file.type]) return file.type;
  const ext = (file.name.split(".").pop() ?? "").toLowerCase();
  return EXT_TYPES[ext] ?? null;
}

function readText(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const title = readText(form, "title");
  const process = readText(form, "process");
  const certNumber = readText(form, "certNumber");
  const issuingBody = readText(form, "issuingBody");
  const positions = readText(form, "positions");
  const issueDateRaw = readText(form, "issueDate");
  const expiresAtRaw = readText(form, "expiresAt");
  const monthsRaw = readText(form, "continuityMonths");
  const notes = readText(form, "notes");

  if (title.length < 2 || title.length > 120) {
    return NextResponse.json(
      { error: "Certification name must be 2 to 120 characters." },
      { status: 400 },
    );
  }
  if (!isProcess(process)) {
    return NextResponse.json({ error: "Pick a welding process from the list." }, { status: 400 });
  }
  if (certNumber.length > 80) {
    return NextResponse.json({ error: "Certificate number is too long." }, { status: 400 });
  }
  if (issuingBody.length > 120) {
    return NextResponse.json({ error: "Issuing body is too long." }, { status: 400 });
  }
  if (positions.length > 80) {
    return NextResponse.json({ error: "Position list is too long." }, { status: 400 });
  }
  if (notes.length > 600) {
    return NextResponse.json({ error: "Notes must be 600 characters or less." }, { status: 400 });
  }

  let issueDate: string | null = null;
  if (issueDateRaw) {
    if (!isValidDateStr(issueDateRaw)) {
      return NextResponse.json({ error: "Enter a valid issue date." }, { status: 400 });
    }
    issueDate = issueDateRaw;
  }
  let expiresAt: string | null = null;
  if (expiresAtRaw) {
    if (!isValidDateStr(expiresAtRaw)) {
      return NextResponse.json({ error: "Enter a valid expiry date." }, { status: 400 });
    }
    expiresAt = expiresAtRaw;
  }
  if (issueDate && expiresAt && expiresAt < issueDate) {
    return NextResponse.json(
      { error: "The expiry date must be on or after the issue date." },
      { status: 400 },
    );
  }

  let continuityMonths = DEFAULT_CONTINUITY_MONTHS;
  if (monthsRaw) {
    const n = Number(monthsRaw);
    if (!Number.isInteger(n) || n < MIN_CONTINUITY_MONTHS || n > MAX_CONTINUITY_MONTHS) {
      return NextResponse.json(
        { error: `Continuity period must be ${MIN_CONTINUITY_MONTHS} to ${MAX_CONTINUITY_MONTHS} months.` },
        { status: 400 },
      );
    }
    continuityMonths = n;
  }

  let fileName: string | null = null;
  let fileMime: string | null = null;
  let fileSize: number | null = null;
  let fileData: Buffer | null = null;

  const entry = form.get("file");
  if (entry instanceof File && entry.size > 0) {
    if (entry.size > MAX_CERT_FILE_BYTES) {
      return NextResponse.json({ error: "Certificate file must be 5 MB or smaller." }, { status: 400 });
    }
    const mime = resolveMime(entry);
    if (!mime) {
      return NextResponse.json(
        { error: "Certificate file must be a PDF, JPG, PNG or WebP." },
        { status: 400 },
      );
    }
    fileName = cleanFileName(entry.name || "certificate");
    fileMime = mime;
    fileSize = entry.size;
    fileData = Buffer.from(await entry.arrayBuffer());
  }

  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO certifications
        (user_id, title, cert_number, issuing_body, process, positions, issue_date, expires_at,
         continuity_months, notes, file_name, file_mime, file_size, file_data)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      user.id,
      title,
      certNumber || null,
      issuingBody || null,
      process,
      positions || null,
      issueDate,
      expiresAt,
      continuityMonths,
      notes || null,
      fileName,
      fileMime,
      fileSize,
      fileData,
    );

  return NextResponse.json(
    { certification: { id: Number(result.lastInsertRowid) }, message: "Certification saved." },
    { status: 201 },
  );
}
