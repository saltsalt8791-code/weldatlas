// Polar (polar.sh) billing helpers. Server only.
import { createHmac, timingSafeEqual } from "node:crypto";

const WEBHOOK_TOLERANCE_SECONDS = 300;
const EXTERNAL_CUSTOMER_PREFIX = "weldatlas-user-";

export function polarApiBase(): string {
  return process.env.POLAR_SERVER === "sandbox"
    ? "https://sandbox-api.polar.sh"
    : "https://api.polar.sh";
}

export function polarConfigured(): boolean {
  return Boolean(process.env.POLAR_ACCESS_TOKEN);
}

export function planProductId(plan: string): string | null {
  if (plan === "monthly") return process.env.POLAR_PRODUCT_MONTHLY_ID || null;
  if (plan === "annual") return process.env.POLAR_PRODUCT_ANNUAL_ID || null;
  return null;
}

/** True when Polar and both plan product IDs are set. */
export function membershipsReady(): boolean {
  return polarConfigured() && Boolean(planProductId("monthly")) && Boolean(planProductId("annual"));
}

export function externalCustomerId(userId: number): string {
  return `${EXTERNAL_CUSTOMER_PREFIX}${userId}`;
}

export function parseExternalCustomerId(value: string | null | undefined): number | null {
  if (!value || !value.startsWith(EXTERNAL_CUSTOMER_PREFIX)) return null;
  const n = Number(value.slice(EXTERNAL_CUSTOMER_PREFIX.length));
  return Number.isInteger(n) && n > 0 ? n : null;
}

/** Public base URL of this app, used for checkout return pages. */
export function appUrl(request: Request): string {
  const configured = process.env.APP_URL;
  if (configured) return configured.replace(/\/+$/, "");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const proto =
    request.headers.get("x-forwarded-proto") ??
    (host?.startsWith("localhost") || host?.startsWith("127.0.0.1") ? "http" : "https");
  if (host) return `${proto}://${host}`;
  return new URL(request.url).origin;
}

async function polarPost<T>(path: string, body: unknown): Promise<T> {
  const token = process.env.POLAR_ACCESS_TOKEN;
  if (!token) throw new Error("POLAR_ACCESS_TOKEN is not set.");
  const res = await fetch(`${polarApiBase()}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!res.ok) {
    throw new Error(`Polar API error ${res.status}: ${text.slice(0, 300)}`);
  }
  return data as T;
}

export async function createCheckoutUrl(input: {
  productId: string;
  email?: string | null;
  userId?: number | null;
  plan: string;
  successUrl: string;
  returnUrl: string;
}): Promise<string> {
  const body: Record<string, unknown> = {
    products: [input.productId],
    metadata: { plan: input.plan },
    success_url: input.successUrl,
    return_url: input.returnUrl,
  };
  if (input.email) body.customer_email = input.email;
  if (input.userId) {
    body.external_customer_id = externalCustomerId(input.userId);
    body.customer_metadata = { user_id: String(input.userId) };
    body.metadata = { user_id: String(input.userId), plan: input.plan };
  }
  const data = await polarPost<{ url?: string }>("/v1/checkout-sessions", body);
  if (!data || typeof data.url !== "string" || !data.url) {
    throw new Error("Polar did not return a checkout URL.");
  }
  return data.url;
}

export async function createCustomerPortalUrl(
  customerId: string,
  returnUrl: string,
): Promise<string> {
  const data = await polarPost<{ customer_portal_url?: string }>("/v1/customer-sessions", {
    customer_id: customerId,
    return_url: returnUrl,
  });
  if (!data || typeof data.customer_portal_url !== "string" || !data.customer_portal_url) {
    throw new Error("Polar did not return a portal URL.");
  }
  return data.customer_portal_url;
}

export interface PolarWebhookEvent {
  type: string;
  data: Record<string, unknown>;
}

function decodeBase64(value: string): Buffer | null {
  try {
    const buf = Buffer.from(value, "base64");
    return buf.length > 0 ? buf : null;
  } catch {
    return null;
  }
}

/**
 * Check the Polar webhook signature and return the event.
 * Polar signs `<webhook-id>.<webhook-timestamp>.<body>` with HMAC-SHA256.
 * Throws when the request is not valid.
 */
export function verifyPolarWebhook(
  body: string,
  headers: Headers,
  secret: string,
): PolarWebhookEvent {
  if (!secret) throw new Error("POLAR_WEBHOOK_SECRET is not set.");

  const id = headers.get("webhook-id");
  const timestampRaw = headers.get("webhook-timestamp");
  const signature = headers.get("webhook-signature");
  if (!id || !timestampRaw || !signature) throw new Error("Missing webhook headers.");

  const timestamp = Number(timestampRaw);
  if (!Number.isFinite(timestamp)) throw new Error("Invalid webhook timestamp.");
  const now = Date.now() / 1000;
  if (
    timestamp < now - WEBHOOK_TOLERANCE_SECONDS ||
    timestamp > now + WEBHOOK_TOLERANCE_SECONDS
  ) {
    throw new Error("Webhook timestamp is outside the allowed window.");
  }

  const signedContent = `${id}.${Math.floor(timestamp)}.${body}`;
  const keys: Buffer[] = [Buffer.from(secret, "utf8")];
  const remainder = secret.startsWith("whsec_") ? secret.slice(6) : secret;
  const decoded = decodeBase64(remainder);
  if (decoded && !decoded.equals(keys[0])) keys.push(decoded);

  const candidates = signature
    .split(" ")
    .map((part) => part.split(","))
    .filter((parts) => parts[0] === "v1" && Boolean(parts[1]))
    .map((parts) => decodeBase64(parts[1]))
    .filter((buf): buf is Buffer => buf !== null);

  let ok = false;
  for (const key of keys) {
    const expected = createHmac("sha256", key).update(signedContent).digest();
    for (const got of candidates) {
      if (got.length === expected.length && timingSafeEqual(got, expected)) {
        ok = true;
        break;
      }
    }
    if (ok) break;
  }
  if (!ok) throw new Error("No matching webhook signature.");

  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    throw new Error("Webhook body is not valid JSON.");
  }
  if (!parsed || typeof parsed !== "object") throw new Error("Webhook body is not an object.");
  const event = parsed as { type?: unknown; data?: unknown };
  if (typeof event.type !== "string") throw new Error("Webhook body has no event type.");
  if (!event.data || typeof event.data !== "object") throw new Error("Webhook body has no data.");
  return { type: event.type, data: event.data as Record<string, unknown> };
}
