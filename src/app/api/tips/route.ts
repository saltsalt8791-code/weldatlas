import { NextResponse } from "next/server";
import { getDb, type TipRow } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { hasTipsAccess } from "@/lib/membership";
import { ALLOY_SLUGS } from "@/data/alloys";
import { PROCESS_KEYS } from "@/data/types";

export async function GET() {
  const user = await getCurrentUser();
  if (!hasTipsAccess(user)) {
    return NextResponse.json(
      { error: "Tips and tricks need a WeldAtlas membership.", tips: [] },
      { status: 403 },
    );
  }
  const tips = getDb()
    .prepare("SELECT * FROM tips WHERE status = 'approved' ORDER BY reviewed_at DESC, id DESC")
    .all() as TipRow[];
  return NextResponse.json({ tips });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Log in to submit a tip." }, { status: 401 });
  if (!hasTipsAccess(user)) {
    return NextResponse.json(
      { error: "A WeldAtlas membership is needed to share a tip." },
      { status: 403 },
    );
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const title = String(data.title ?? "").trim();
  const body = String(data.body ?? "").trim();
  const alloySlugRaw = data.alloySlug ? String(data.alloySlug) : null;
  const processRaw = data.process ? String(data.process) : null;

  if (title.length < 4 || title.length > 100) {
    return NextResponse.json({ error: "Title must be 4 to 100 characters." }, { status: 400 });
  }
  if (body.length < 15 || body.length > 1500) {
    return NextResponse.json({ error: "Tip text must be 15 to 1500 characters." }, { status: 400 });
  }
  if (alloySlugRaw && !ALLOY_SLUGS.has(alloySlugRaw)) {
    return NextResponse.json({ error: "Pick an alloy from the list, or leave it blank." }, { status: 400 });
  }
  if (processRaw && !(PROCESS_KEYS as readonly string[]).includes(processRaw)) {
    return NextResponse.json({ error: "Pick a process from the list, or leave it blank." }, { status: 400 });
  }

  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO tips (user_id, author_name, title, body, alloy_slug, process, status)
       VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
    )
    .run(user.id, user.name, title, body, alloySlugRaw, processRaw);

  return NextResponse.json(
    { tip: { id: Number(result.lastInsertRowid), status: "pending" }, message: "Thanks. Your tip is waiting for review." },
    { status: 201 },
  );
}
