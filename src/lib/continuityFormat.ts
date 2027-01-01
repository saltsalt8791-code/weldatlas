// Small display helpers for weld continuity. Safe for client and server code.
import type { ContinuityStatus } from "./continuity";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** Show a YYYY-MM-DD date as "Mar 5, 2026". */
export function formatDate(dateStr: string | null): string {
  if (!dateStr) return "—";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  return `${MONTH_NAMES[m - 1] ?? m} ${d}, ${y}`;
}

/** One plain sentence about the continuity deadline. */
export function continuityNote(status: ContinuityStatus): string {
  if (status.state === "cert-expired") return "The certificate expiry date has passed.";
  if (!status.deadline) return "Log a weld to start the continuity clock.";
  if (status.daysLeft === null) return "";
  if (status.daysLeft < 0) {
    const n = Math.abs(status.daysLeft);
    return `${n} ${n === 1 ? "day" : "days"} past the continuity deadline.`;
  }
  if (status.daysLeft === 0) return "The continuity deadline is today.";
  return `${status.daysLeft} ${status.daysLeft === 1 ? "day" : "days"} left before the continuity deadline.`;
}
