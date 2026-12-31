import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getMembership } from "@/lib/membership";
import { appUrl, createCustomerPortalUrl, polarConfigured } from "@/lib/polar";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Log in to manage your membership." }, { status: 401 });
  }

  const membership = getMembership(user.id);
  if (!membership?.polar_customer_id) {
    return NextResponse.json({ error: "No membership found for your account." }, { status: 404 });
  }

  if (!polarConfigured()) {
    return NextResponse.json(
      { error: "Membership payments are not switched on yet." },
      { status: 503 },
    );
  }

  try {
    const url = await createCustomerPortalUrl(
      membership.polar_customer_id,
      `${appUrl(request)}/profile`,
    );
    return NextResponse.json({ url });
  } catch (err) {
    console.error("Polar portal failed:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "Could not open the billing page. Try again in a moment." },
      { status: 502 },
    );
  }
}
