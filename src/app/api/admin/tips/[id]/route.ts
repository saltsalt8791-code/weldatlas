import { NextResponse } from "next/server";
import { getDb, type TipRow } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { ALLOY_SLUGS } from "@/data/alloys";
import { PROCESS_KEYS } from "@/data/types";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });
  if (user.role !== "admin") return NextResponse.json({ error: "Only an admin can review tips." }, { status: 403 });

  const { id } = await context.params;
  const tipId = Number(id);
  if (!Number.isInteger(tipId) || tipId <= 0) {
    return NextResponse.json({ error: "Tip not found." }, { status: 404 });
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const db = getDb();
  const tip = db.prepare("SELECT * FROM tips WHERE id = ?").get(tipId) as TipRow | undefined;
  if (!tip) return NextResponse.json({ error: "Tip not found." }, { status: 404 });

  const action = String(data.action ?? "");

  if (action === "approve" || action === "reject") {
    const status = action === "approve" ? "approved" : "rejected";
    db.prepare("UPDATE tips SET status = ?, reviewed_at = datetime('now') WHERE id = ?").run(status, tipId);
    const updated = db.prepare("SELECT * FROM tips WHERE id = ?").get(tipId) as TipRow;
    return NextResponse.json({ tip: updated });
  }

  if (action === "edit") {
    const title = String(data.title ?? "").trim();
    const body = String(data.body ?? "").trim();
    const alloySlug = data.alloySlug ? String(data.alloySlug) : null;
    const process = data.process ? String(data.process) : null;

    if (title.length < 4 || title.length > 100) {
      return NextResponse.json({ error: "Title must be 4 to 100 characters." }, { status: 400 });
    }
    if (body.length < 15 || body.length > 1500) {
      return NextResponse.json({ error: "Tip text must be 15 to 1500 characters." }, { status: 400 });
    }
    if (alloySlug && !ALLOY_SLUGS.has(alloySlug)) {
      return NextResponse.json({ error: "Pick an alloy from the list, or leave it blank." }, { status: 400 });
    }
    if (process && !(PROCESS_KEYS as readonly string[]).includes(process)) {
      return NextResponse.json({ error: "Pick a process from the list, or leave it blank." }, { status: 400 });
    }
    db.prepare("UPDATE tips SET title = ?, body = ?, alloy_slug = ?, process = ? WHERE id = ?").run(
      title,
      body,
      alloySlug,
      process,
      tipId,
    );
    const updated = db.prepare("SELECT * FROM tips WHERE id = ?").get(tipId) as TipRow;
    return NextResponse.json({ tip: updated });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
