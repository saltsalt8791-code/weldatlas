import { NextResponse } from "next/server";
import { cleanFileName, getCertFileByToken } from "@/lib/continuity";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ token: string; id: string }> },
) {
  const { token, id } = await context.params;
  const certId = Number(id);
  if (!Number.isInteger(certId) || certId <= 0) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
  const file = getCertFileByToken(token, certId);
  if (!file) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
  const safeName = cleanFileName(file.file_name).replace(/"/g, "");
  const bytes = new Uint8Array(file.file_data);
  return new Response(bytes, {
    headers: {
      "Content-Type": file.file_mime,
      "Content-Length": String(bytes.byteLength),
      "Content-Disposition": `inline; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(safeName)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
