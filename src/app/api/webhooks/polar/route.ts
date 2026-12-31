import { NextResponse } from "next/server";
import {
  syncPolarSubscription,
  type PolarSubscriptionData,
} from "@/lib/membership";
import { verifyPolarWebhook } from "@/lib/polar";

export async function POST(request: Request) {
  const secret = process.env.POLAR_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Webhook is not set up." }, { status: 503 });
  }

  const body = await request.text();

  let event: { type: string; data: Record<string, unknown> };
  try {
    event = verifyPolarWebhook(body, request.headers, secret);
  } catch (err) {
    console.error("Polar webhook rejected:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Invalid webhook." }, { status: 401 });
  }

  try {
    if (event.type.startsWith("subscription.")) {
      const saved = syncPolarSubscription(
        event.type,
        event.data as PolarSubscriptionData,
      );
      if (!saved) {
        console.warn(
          `Polar webhook ${event.type}: no matching user for subscription ${String(event.data.id ?? "unknown")}.`,
        );
      }
    }
    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Polar webhook failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Webhook handling failed." }, { status: 500 });
  }
}
