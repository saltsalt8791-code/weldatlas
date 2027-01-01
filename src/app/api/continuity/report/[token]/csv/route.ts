import { NextResponse } from "next/server";
import { buildReportCsv, cleanFileName, getQaReport } from "@/lib/continuity";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  const report = getQaReport(token);
  if (!report) {
    return NextResponse.json({ error: "Report not found or link turned off." }, { status: 404 });
  }
  const csv = buildReportCsv(report);
  const fileName = cleanFileName(`weld-continuity-${report.welder.name}.csv`);
  return new Response("\uFEFF" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${fileName.replace(/"/g, "")}"; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
