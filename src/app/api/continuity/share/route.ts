import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createShare, deleteShare, rotateShare } from "@/lib/continuity";

export const runtime = "nodejs";

/** Create a share link if the welder has none. Returns the current token. */
export async function POST() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });
  return NextResponse.json({ token: createShare(user.id) });
}

/** Replace the share link. The old link stops working at once. */
export async function PUT() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });
  return NextResponse.json({ token: rotateShare(user.id) });
}

/** Turn off the share link. */
export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });
  deleteShare(user.id);
  return NextResponse.json({ ok: true });
}
