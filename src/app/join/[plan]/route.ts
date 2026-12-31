import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getMembership, membershipIsActive } from "@/lib/membership";
import { isPlanKey } from "@/lib/plans";
import { appUrl, createCheckoutUrl, membershipsReady, planProductId } from "@/lib/polar";

export const dynamic = "force-dynamic";

/**
 * Shareable checkout link: /join/monthly and /join/annual.
 * Logged-in users get checkout tied to their account.
 * Guests can also pay, and the membership is claimed when they make an
 * account with the same email.
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ plan: string }> },
) {
  const { plan } = await context.params;
  const base = appUrl(request);

  if (!isPlanKey(plan)) {
    return NextResponse.redirect(`${base}/membership`);
  }

  const user = await getCurrentUser();
  if (user && membershipIsActive(getMembership(user.id))) {
    return NextResponse.redirect(`${base}/membership`);
  }

  const productId = planProductId(plan);
  if (!membershipsReady() || !productId) {
    return NextResponse.redirect(`${base}/membership`);
  }

  try {
    const url = await createCheckoutUrl({
      productId,
      email: user?.email ?? null,
      userId: user?.id ?? null,
      plan,
      successUrl: `${base}/membership?checkout=success`,
      returnUrl: `${base}/membership`,
    });
    return NextResponse.redirect(url, 303);
  } catch (err) {
    console.error("Polar checkout link failed:", err instanceof Error ? err.message : err);
    return NextResponse.redirect(`${base}/membership`);
  }
}
