import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getMembership, membershipIsActive } from "@/lib/membership";
import { isPlanKey } from "@/lib/plans";
import { appUrl, createCheckoutUrl, membershipsReady, planProductId } from "@/lib/polar";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Log in to join." }, { status: 401 });
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const plan = String(data.plan ?? "");
  if (!isPlanKey(plan)) {
    return NextResponse.json({ error: "Pick a plan." }, { status: 400 });
  }

  if (membershipIsActive(getMembership(user.id))) {
    return NextResponse.json(
      { error: "You are already a member. Use Manage subscription to change your plan." },
      { status: 409 },
    );
  }

  const productId = planProductId(plan);
  if (!membershipsReady() || !productId) {
    return NextResponse.json(
      { error: "Membership payments are not switched on yet. Please check back soon." },
      { status: 503 },
    );
  }

  const base = appUrl(request);
  try {
    const url = await createCheckoutUrl({
      productId,
      email: user.email,
      userId: user.id,
      plan,
      successUrl: `${base}/membership?checkout=success`,
      returnUrl: `${base}/membership`,
    });
    return NextResponse.json({ url });
  } catch (err) {
    console.error("Polar checkout failed:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "Could not start checkout. Try again in a moment." },
      { status: 502 },
    );
  }
}
