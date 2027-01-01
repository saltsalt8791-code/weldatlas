// Weld continuity records and rules. Server only.
import { randomBytes } from "node:crypto";
import { getDb } from "./db";
import { PROCESS_KEYS } from "@/data/types";

export const DEFAULT_CONTINUITY_MONTHS = 6;
export const MIN_CONTINUITY_MONTHS = 1;
export const MAX_CONTINUITY_MONTHS = 24;
export const MAX_CERT_FILE_BYTES = 5 * 1024 * 1024;

// File types a welder may upload for a certification document.
export const CERT_FILE_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export function isProcess(value: string): boolean {
  return (PROCESS_KEYS as readonly string[]).includes(value);
}

export interface CertificationRow {
  id: number;
  user_id: number;
  title: string;
  cert_number: string | null;
  issuing_body: string | null;
  process: string;
  positions: string | null;
  issue_date: string | null;
  expires_at: string | null;
  continuity_months: number;
  notes: string | null;
  file_name: string | null;
  file_mime: string | null;
  file_size: number | null;
  created_at: string;
}

export interface WeldLogRow {
  id: number;
  user_id: number;
  cert_id: number | null;
  performed_on: string;
  company: string | null;
  project: string | null;
  wps_number: string | null;
  process: string;
  position: string | null;
  filler: string | null;
  base_metal: string | null;
  thickness: string | null;
  joint_type: string | null;
  notes: string | null;
  created_at: string;
}

export interface WeldLogView extends WeldLogRow {
  cert_title: string | null;
}

export type ContinuityState = "valid" | "due-soon" | "lapsed" | "no-welds" | "cert-expired";

export interface ContinuityStatus {
  state: ContinuityState;
  label: string;
  badge: string;
  lastWeldOn: string | null;
  deadline: string | null;
  daysLeft: number | null;
  weldCount: number;
}

export interface CertificationView {
  cert: CertificationRow;
  hasFile: boolean;
  status: ContinuityStatus;
}

export interface QaReport {
  welder: { name: string; email: string };
  certs: CertificationView[];
  welds: WeldLogView[];
  generatedOn: string;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDateStr(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function todayStr(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/** Add whole months to a YYYY-MM-DD date, keeping the day when it exists. */
export function addMonths(dateStr: string, months: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1 + months, 1));
  const lastDay = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(d, lastDay));
  return first.toISOString().slice(0, 10);
}

/** Whole days from one YYYY-MM-DD date to another. Negative when `to` is in the past. */
export function daysUntil(from: string, to: string): number {
  return Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000,
  );
}

/**
 * Continuity status for one certification.
 *
 * A weld counts for a cert when it is linked to that cert, or when it has no cert
 * link and uses the same process. The continuity clock starts from the latest
 * counted weld. If the welder has not logged a weld yet, it starts from the issue date.
 */
export function continuityStatus(
  cert: CertificationRow,
  welds: WeldLogRow[],
  now: Date = new Date(),
): ContinuityStatus {
  const today = todayStr(now);
  const counted = welds.filter(
    (w) => w.cert_id === cert.id || (w.cert_id === null && w.process === cert.process),
  );
  const sorted = [...counted].sort((a, b) =>
    a.performed_on < b.performed_on ? 1 : a.performed_on > b.performed_on ? -1 : b.id - a.id,
  );
  const lastWeldOn = sorted[0]?.performed_on ?? null;
  const period = cert.continuity_months > 0 ? cert.continuity_months : DEFAULT_CONTINUITY_MONTHS;

  if (cert.expires_at && cert.expires_at < today) {
    return {
      state: "cert-expired",
      label: "Cert expired",
      badge: "badge-bad",
      lastWeldOn,
      deadline: cert.expires_at,
      daysLeft: daysUntil(today, cert.expires_at),
      weldCount: counted.length,
    };
  }

  const base = lastWeldOn ?? cert.issue_date ?? null;
  if (!base) {
    return {
      state: "no-welds",
      label: "No welds logged",
      badge: "badge-warn",
      lastWeldOn: null,
      deadline: null,
      daysLeft: null,
      weldCount: 0,
    };
  }

  const deadline = addMonths(base, period);
  const daysLeft = daysUntil(today, deadline);

  if (daysLeft < 0) {
    return {
      state: "lapsed",
      label: "Continuity lapsed",
      badge: "badge-bad",
      lastWeldOn,
      deadline,
      daysLeft,
      weldCount: counted.length,
    };
  }
  if (!lastWeldOn) {
    return {
      state: "valid",
      label: "No welds logged",
      badge: "badge-warn",
      lastWeldOn: null,
      deadline,
      daysLeft,
      weldCount: 0,
    };
  }
  if (daysLeft <= 30) {
    return {
      state: "due-soon",
      label: "Due soon",
      badge: "badge-warn",
      lastWeldOn,
      deadline,
      daysLeft,
      weldCount: counted.length,
    };
  }
  return {
    state: "valid",
    label: "Current",
    badge: "badge-good",
    lastWeldOn,
    deadline,
    daysLeft,
    weldCount: counted.length,
  };
}

const CERT_COLS =
  "id, user_id, title, cert_number, issuing_body, process, positions, issue_date, expires_at, continuity_months, notes, file_name, file_mime, file_size, created_at";

type CertWithFlag = CertificationRow & { has_file: number | null };

function toView(row: CertWithFlag, welds: WeldLogRow[], now: Date): CertificationView {
  const { has_file: hasFileFlag, ...cert } = row;
  return {
    cert,
    hasFile: Boolean(hasFileFlag),
    status: continuityStatus(cert, welds, now),
  };
}

export function getCertification(userId: number, certId: number): CertificationRow | null {
  const row = getDb()
    .prepare(`SELECT ${CERT_COLS} FROM certifications WHERE id = ? AND user_id = ?`)
    .get(certId, userId) as CertificationRow | undefined;
  return row ?? null;
}

export function listWelds(userId: number, limit = 200): WeldLogView[] {
  return getDb()
    .prepare(
      `SELECT w.*, c.title AS cert_title
       FROM weld_logs w
       LEFT JOIN certifications c ON c.id = w.cert_id AND c.user_id = w.user_id
       WHERE w.user_id = ?
       ORDER BY w.performed_on DESC, w.id DESC
       LIMIT ?`,
    )
    .all(userId, limit) as WeldLogView[];
}

export function listCertificationViews(userId: number, now: Date = new Date()): CertificationView[] {
  const rows = getDb()
    .prepare(
      `SELECT ${CERT_COLS}, (file_data IS NOT NULL) AS has_file
       FROM certifications WHERE user_id = ? ORDER BY id DESC`,
    )
    .all(userId) as CertWithFlag[];
  const welds = listWelds(userId, 5000);
  return rows.map((row) => toView(row, welds, now));
}

export function summaryCounts(views: CertificationView[]): {
  total: number;
  current: number;
  dueSoon: number;
  lapsed: number;
} {
  return {
    total: views.length,
    current: views.filter((v) => v.status.state === "valid" && v.status.lastWeldOn).length,
    dueSoon: views.filter((v) => v.status.state === "due-soon").length,
    lapsed: views.filter((v) => v.status.state === "lapsed" || v.status.state === "cert-expired").length,
  };
}

/* ---------- Share links for QA ---------- */

export interface ShareRow {
  user_id: number;
  token: string;
  created_at: string;
  updated_at: string;
}

export function isShareToken(token: string): boolean {
  return /^[a-f0-9]{64}$/.test(token);
}

function newShareToken(): string {
  return randomBytes(32).toString("hex");
}

export function getShare(userId: number): ShareRow | null {
  const row = getDb()
    .prepare("SELECT * FROM continuity_shares WHERE user_id = ?")
    .get(userId) as ShareRow | undefined;
  return row ?? null;
}

/** Return the existing share token, or make one if the welder has none. */
export function createShare(userId: number): string {
  const existing = getShare(userId);
  if (existing) return existing.token;
  const token = newShareToken();
  getDb()
    .prepare("INSERT INTO continuity_shares (user_id, token) VALUES (?, ?)")
    .run(userId, token);
  return token;
}

/** Replace the share token. The old link stops working at once. */
export function rotateShare(userId: number): string {
  const token = newShareToken();
  getDb()
    .prepare(
      `INSERT INTO continuity_shares (user_id, token, updated_at)
       VALUES (?, ?, datetime('now'))
       ON CONFLICT(user_id) DO UPDATE SET token = excluded.token, updated_at = datetime('now')`,
    )
    .run(userId, token);
  return token;
}

export function deleteShare(userId: number): void {
  getDb().prepare("DELETE FROM continuity_shares WHERE user_id = ?").run(userId);
}

export function getShareByToken(
  token: string,
): { userId: number; name: string; email: string } | null {
  if (!isShareToken(token)) return null;
  const row = getDb()
    .prepare(
      `SELECT s.user_id AS userId, u.name AS name, u.email AS email
       FROM continuity_shares s JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`,
    )
    .get(token) as { userId: number; name: string; email: string } | undefined;
  return row ?? null;
}

/* ---------- QA report ---------- */

export function getQaReport(token: string, now: Date = new Date()): QaReport | null {
  const share = getShareByToken(token);
  if (!share) return null;
  const rows = getDb()
    .prepare(
      `SELECT ${CERT_COLS}, (file_data IS NOT NULL) AS has_file
       FROM certifications WHERE user_id = ? ORDER BY id ASC`,
    )
    .all(share.userId) as CertWithFlag[];
  const welds = listWelds(share.userId, 1000);
  return {
    welder: { name: share.name, email: share.email },
    certs: rows.map((row) => toView(row, welds, now)),
    welds,
    generatedOn: todayStr(now),
  };
}

export function getCertFile(
  userId: number,
  certId: number,
): { file_name: string; file_mime: string; file_data: Buffer } | null {
  const row = getDb()
    .prepare(
      `SELECT file_name, file_mime, file_data FROM certifications
       WHERE id = ? AND user_id = ? AND file_data IS NOT NULL`,
    )
    .get(certId, userId) as
    | { file_name: string | null; file_mime: string | null; file_data: Buffer | null }
    | undefined;
  if (!row || !row.file_data) return null;
  return {
    file_name: row.file_name || "certificate",
    file_mime: row.file_mime || "application/octet-stream",
    file_data: row.file_data,
  };
}

export function getCertFileByToken(
  token: string,
  certId: number,
): { file_name: string; file_mime: string; file_data: Buffer } | null {
  const share = getShareByToken(token);
  if (!share) return null;
  return getCertFile(share.userId, certId);
}

/** Keep only the base file name and plain characters, for safe storage and headers. */
export function cleanFileName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "certificate";
  const cleaned = base.replace(/[^\w.\- ()]+/g, "_").trim().slice(0, 120);
  return cleaned || "certificate";
}

/* ---------- CSV export ---------- */

function csvCell(value: unknown): string {
  const text = value === null || value === undefined ? "" : String(value);
  // Stop spreadsheet apps from treating a cell as a formula.
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

function csvRow(cells: unknown[]): string {
  return cells.map(csvCell).join(",");
}

export function buildReportCsv(report: QaReport): string {
  const lines: string[] = [];
  lines.push(csvRow(["WeldAtlas - Weld Continuity Report"]));
  lines.push(csvRow(["Welder", report.welder.name]));
  lines.push(csvRow(["Email", report.welder.email]));
  lines.push(csvRow(["Generated", report.generatedOn]));
  lines.push("");
  lines.push(csvRow(["Certifications"]));
  lines.push(
    csvRow([
      "Title",
      "Certificate number",
      "Issuing body",
      "Process",
      "Position(s)",
      "Issue date",
      "Expiry date",
      "Continuity period (months)",
      "Last counted weld",
      "Continuity deadline",
      "Status",
      "Welds counted",
      "Certificate file",
      "Notes",
    ]),
  );
  for (const view of report.certs) {
    const { cert, status, hasFile } = view;
    lines.push(
      csvRow([
        cert.title,
        cert.cert_number ?? "",
        cert.issuing_body ?? "",
        cert.process,
        cert.positions ?? "",
        cert.issue_date ?? "",
        cert.expires_at ?? "",
        cert.continuity_months,
        status.lastWeldOn ?? "",
        status.deadline ?? "",
        status.label,
        status.weldCount,
        hasFile ? cert.file_name ?? "yes" : "",
        cert.notes ?? "",
      ]),
    );
  }
  lines.push("");
  lines.push(csvRow(["Weld log"]));
  lines.push(
    csvRow([
      "Date",
      "Certification",
      "Process",
      "Position",
      "Company",
      "Project",
      "WPS number",
      "Filler",
      "Base metal",
      "Thickness",
      "Joint type",
      "Notes",
    ]),
  );
  for (const w of report.welds) {
    lines.push(
      csvRow([
        w.performed_on,
        w.cert_title ?? "",
        w.process,
        w.position ?? "",
        w.company ?? "",
        w.project ?? "",
        w.wps_number ?? "",
        w.filler ?? "",
        w.base_metal ?? "",
        w.thickness ?? "",
        w.joint_type ?? "",
        w.notes ?? "",
      ]),
    );
  }
  return lines.join("\r\n") + "\r\n";
}
