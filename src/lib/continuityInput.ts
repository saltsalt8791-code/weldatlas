// Shared input checks for weld continuity forms. Server only.
import {
  CERT_FILE_TYPES,
  DEFAULT_CONTINUITY_MONTHS,
  MAX_CERT_FILE_BYTES,
  MAX_CONTINUITY_MONTHS,
  MIN_CONTINUITY_MONTHS,
  cleanFileName,
  getCertification,
  isProcess,
  isValidDateStr,
  todayStr,
} from "./continuity";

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

export type ParseResult<T> = { ok: true; value: T } | { ok: false; error: string };

export interface CertificationInput {
  title: string;
  certNumber: string | null;
  issuingBody: string | null;
  process: string;
  positions: string | null;
  issueDate: string | null;
  expiresAt: string | null;
  continuityMonths: number;
  notes: string | null;
  file: { name: string; mime: string; size: number; data: Buffer } | null;
  removeFile: boolean;
}

/** Check a certification form (used for both add and edit). */
export async function parseCertificationForm(
  form: FormData,
): Promise<ParseResult<CertificationInput>> {
  const title = readText(form, "title");
  const process = readText(form, "process");
  const certNumber = readText(form, "certNumber");
  const issuingBody = readText(form, "issuingBody");
  const positions = readText(form, "positions");
  const issueDateRaw = readText(form, "issueDate");
  const expiresAtRaw = readText(form, "expiresAt");
  const monthsRaw = readText(form, "continuityMonths");
  const notes = readText(form, "notes");
  const removeFlag = readText(form, "removeFile");
  const removeFile = removeFlag === "1" || removeFlag === "true" || removeFlag === "on";

  if (title.length < 2 || title.length > 120) {
    return { ok: false, error: "Certification name must be 2 to 120 characters." };
  }
  if (!isProcess(process)) {
    return { ok: false, error: "Pick a welding process from the list." };
  }
  if (certNumber.length > 80) {
    return { ok: false, error: "Certificate number is too long." };
  }
  if (issuingBody.length > 120) {
    return { ok: false, error: "Issuing body is too long." };
  }
  if (positions.length > 80) {
    return { ok: false, error: "Position list is too long." };
  }
  if (notes.length > 600) {
    return { ok: false, error: "Notes must be 600 characters or less." };
  }

  let issueDate: string | null = null;
  if (issueDateRaw) {
    if (!isValidDateStr(issueDateRaw)) {
      return { ok: false, error: "Enter a valid issue date." };
    }
    issueDate = issueDateRaw;
  }
  let expiresAt: string | null = null;
  if (expiresAtRaw) {
    if (!isValidDateStr(expiresAtRaw)) {
      return { ok: false, error: "Enter a valid expiry date." };
    }
    expiresAt = expiresAtRaw;
  }
  if (issueDate && expiresAt && expiresAt < issueDate) {
    return { ok: false, error: "The expiry date must be on or after the issue date." };
  }

  let continuityMonths = DEFAULT_CONTINUITY_MONTHS;
  if (monthsRaw) {
    const n = Number(monthsRaw);
    if (!Number.isInteger(n) || n < MIN_CONTINUITY_MONTHS || n > MAX_CONTINUITY_MONTHS) {
      return {
        ok: false,
        error: `Continuity period must be ${MIN_CONTINUITY_MONTHS} to ${MAX_CONTINUITY_MONTHS} months.`,
      };
    }
    continuityMonths = n;
  }

  let file: CertificationInput["file"] = null;
  const entry = form.get("file");
  if (entry instanceof File && entry.size > 0) {
    if (entry.size > MAX_CERT_FILE_BYTES) {
      return { ok: false, error: "Certificate file must be 5 MB or smaller." };
    }
    const mime = resolveMime(entry);
    if (!mime) {
      return { ok: false, error: "Certificate file must be a PDF, JPG, PNG or WebP." };
    }
    file = {
      name: cleanFileName(entry.name || "certificate"),
      mime,
      size: entry.size,
      data: Buffer.from(await entry.arrayBuffer()),
    };
  }

  return {
    ok: true,
    value: {
      title,
      certNumber: certNumber || null,
      issuingBody: issuingBody || null,
      process,
      positions: positions || null,
      issueDate,
      expiresAt,
      continuityMonths,
      notes: notes || null,
      file,
      removeFile,
    },
  };
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export interface WeldInput {
  certId: number | null;
  performedOn: string;
  process: string;
  position: string | null;
  company: string | null;
  project: string | null;
  wpsNumber: string | null;
  filler: string | null;
  baseMetal: string | null;
  thickness: string | null;
  jointType: string | null;
  notes: string | null;
}

/** Check a weld log payload (used for both add and edit). */
export function parseWeldInput(
  userId: number,
  data: Record<string, unknown>,
): ParseResult<WeldInput> {
  const performedOn = text(data.performedOn);
  if (!isValidDateStr(performedOn)) {
    return { ok: false, error: "Enter the date you made the weld." };
  }
  if (performedOn > todayStr()) {
    return { ok: false, error: "The weld date cannot be in the future." };
  }

  let certId: number | null = null;
  let defaultProcess = "";
  if (data.certId !== null && data.certId !== undefined && data.certId !== "") {
    const parsed = Number(data.certId);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      return { ok: false, error: "Pick a certification from your list." };
    }
    const cert = getCertification(userId, parsed);
    if (!cert) {
      return { ok: false, error: "Pick a certification from your list." };
    }
    certId = cert.id;
    defaultProcess = cert.process;
  }

  const process = text(data.process) || defaultProcess;
  if (!isProcess(process)) {
    return { ok: false, error: "Pick a welding process from the list." };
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
      return { ok: false, error: `The ${name} field is too long (max ${max}).` };
    }
  }

  return {
    ok: true,
    value: {
      certId,
      performedOn,
      process,
      position: position || null,
      company: company || null,
      project: project || null,
      wpsNumber: wpsNumber || null,
      filler: filler || null,
      baseMetal: baseMetal || null,
      thickness: thickness || null,
      jointType: jointType || null,
      notes: notes || null,
    },
  };
}
