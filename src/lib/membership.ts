// Membership records and tip access rules. Server only.
import { getDb } from "./db";
import { parseExternalCustomerId } from "./polar";

export interface MembershipRow {
  user_id: number;
  plan: string;
  status: string;
  polar_subscription_id: string | null;
  polar_customer_id: string | null;
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
}

export function getMembership(userId: number): MembershipRow | null {
  const row = getDb()
    .prepare("SELECT * FROM memberships WHERE user_id = ?")
    .get(userId) as MembershipRow | undefined;
  return row ?? null;
}

/**
 * True when the row gives access now.
 * Active and trialing members get access. Past-due and canceled members keep access
 * until the end of the paid period. Revoked and inactive members do not.
 */
export function membershipIsActive(row: MembershipRow | null, now: Date = new Date()): boolean {
  if (!row) return false;
  if (row.status === "active" || row.status === "trialing") return true;
  if (row.status === "past_due" || row.status === "canceled") {
    if (!row.current_period_end) return false;
    const end = new Date(row.current_period_end).getTime();
    return Number.isFinite(end) && end > now.getTime();
  }
  return false;
}

/** Admins always have access. Other users need an active membership. */
export function hasTipsAccess(
  user: { id: number; role: string } | null | undefined,
): boolean {
  if (!user) return false;
  if (user.role === "admin") return true;
  return membershipIsActive(getMembership(user.id));
}

export interface PolarSubscriptionData {
  id?: string | null;
  status?: string | null;
  recurring_interval?: string | null;
  product_id?: string | null;
  customer_id?: string | null;
  current_period_end?: string | null;
  ended_at?: string | null;
  metadata?: Record<string, unknown> | null;
  customer?: {
    id?: string | null;
    email?: string | null;
    external_id?: string | null;
  } | null;
}

const POLAR_STATUS_MAP: Record<string, string> = {
  active: "active",
  trialing: "trialing",
  past_due: "past_due",
  canceled: "canceled",
  paused: "paused",
  unpaid: "inactive",
  incomplete: "inactive",
  incomplete_expired: "inactive",
  trial_ended: "inactive",
};

export function planFromSubscription(sub: PolarSubscriptionData): string {
  if (sub.recurring_interval === "year") return "annual";
  if (sub.recurring_interval === "month") return "monthly";
  const productId = sub.product_id ?? null;
  if (productId && productId === process.env.POLAR_PRODUCT_ANNUAL_ID) return "annual";
  if (productId && productId === process.env.POLAR_PRODUCT_MONTHLY_ID) return "monthly";
  return "monthly";
}

interface PendingMembershipRow {
  email: string;
  plan: string;
  status: string;
  polar_subscription_id: string | null;
  polar_customer_id: string | null;
  current_period_end: string | null;
  updated_at: string;
}

function subscriptionState(
  eventType: string,
  sub: PolarSubscriptionData,
): { status: string; periodEnd: string | null } {
  let status =
    eventType === "subscription.revoked"
      ? "revoked"
      : POLAR_STATUS_MAP[sub.status ?? ""] ?? "inactive";
  let periodEnd = sub.current_period_end ?? null;

  if (status === "revoked") {
    const end = sub.ended_at ?? sub.current_period_end ?? null;
    periodEnd = end;
    if (end && new Date(end).getTime() > Date.now()) {
      // Time is still paid for, so keep access until the period ends.
      status = "canceled";
    }
  }
  return { status, periodEnd };
}

function isGranting(status: string): boolean {
  return status === "active" || status === "trialing" || status === "past_due";
}

/**
 * A guest paid through a shareable checkout link and has no WeldAtlas account yet.
 * Keep the membership under their email until they register or log in.
 */
function savePendingMembership(eventType: string, sub: PolarSubscriptionData): boolean {
  const subscriptionId = typeof sub.id === "string" && sub.id ? sub.id : null;
  const email = (sub.customer?.email ?? "").trim().toLowerCase();
  if (!subscriptionId || !email) return false;

  const { status, periodEnd } = subscriptionState(eventType, sub);
  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM pending_memberships WHERE email = ?")
    .get(email) as PendingMembershipRow | undefined;
  if (existing?.polar_subscription_id && existing.polar_subscription_id !== subscriptionId) {
    // An older or second subscription ended. Keep the subscription that is already on file.
    if (!isGranting(status)) return false;
  }

  const plan = planFromSubscription(sub);
  const customerId = sub.customer_id ?? sub.customer?.id ?? null;
  db.prepare(
    `INSERT INTO pending_memberships (email, plan, status, polar_subscription_id, polar_customer_id, current_period_end, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(email) DO UPDATE SET
       plan = excluded.plan,
       status = excluded.status,
       polar_subscription_id = excluded.polar_subscription_id,
       polar_customer_id = excluded.polar_customer_id,
       current_period_end = excluded.current_period_end,
       updated_at = datetime('now')`,
  ).run(email, plan, status, subscriptionId, customerId, periodEnd);
  return true;
}

/** Attach a paid guest membership to a WeldAtlas user with the same email. */
export function claimPendingMembership(userId: number, email: string): boolean {
  const key = email.trim().toLowerCase();
  if (!key) return false;
  const db = getDb();
  const pending = db
    .prepare("SELECT * FROM pending_memberships WHERE email = ?")
    .get(key) as PendingMembershipRow | undefined;
  if (!pending || !pending.polar_subscription_id) return false;

  const existing = getMembership(userId);
  if (
    existing?.polar_subscription_id &&
    existing.polar_subscription_id !== pending.polar_subscription_id
  ) {
    if (membershipIsActive(existing) || !isGranting(pending.status)) return false;
  }

  db.prepare(
    `INSERT INTO memberships (user_id, plan, status, polar_subscription_id, polar_customer_id, current_period_end, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id) DO UPDATE SET
       plan = excluded.plan,
       status = excluded.status,
       polar_subscription_id = excluded.polar_subscription_id,
       polar_customer_id = excluded.polar_customer_id,
       current_period_end = excluded.current_period_end,
       updated_at = datetime('now')`,
  ).run(
    userId,
    pending.plan,
    pending.status,
    pending.polar_subscription_id,
    pending.polar_customer_id,
    pending.current_period_end,
  );
  db.prepare("DELETE FROM pending_memberships WHERE email = ?").run(key);
  return true;
}

function findUserId(sub: PolarSubscriptionData): number | null {
  const meta = sub.metadata;
  if (meta && typeof meta === "object") {
    const raw = (meta as Record<string, unknown>).user_id;
    if (raw !== undefined && raw !== null) {
      const n = Number(raw);
      if (Number.isInteger(n) && n > 0) return n;
    }
  }

  const fromExternal = parseExternalCustomerId(sub.customer?.external_id ?? null);
  if (fromExternal) return fromExternal;

  const email = (sub.customer?.email ?? "").trim().toLowerCase();
  if (email) {
    const row = getDb()
      .prepare("SELECT id FROM users WHERE lower(email) = ?")
      .get(email) as { id: number } | undefined;
    if (row) return row.id;
  }
  return null;
}

/**
 * Save a Polar subscription event into the memberships table.
 * Returns false when no WeldAtlas user matches the subscription.
 */
export function syncPolarSubscription(eventType: string, sub: PolarSubscriptionData): boolean {
  const subscriptionId = typeof sub.id === "string" && sub.id ? sub.id : null;
  if (!subscriptionId) return false;

  const userId = findUserId(sub);
  if (!userId) {
    savePendingMembership(eventType, sub);
    return false;
  }

  const { status, periodEnd } = subscriptionState(eventType, sub);

  const existing = getMembership(userId);
  if (existing?.polar_subscription_id && existing.polar_subscription_id !== subscriptionId) {
    // An older or second subscription ended. Keep the subscription that is already on file.
    if (!isGranting(status)) return false;
  }

  const plan = planFromSubscription(sub);
  const customerId = sub.customer_id ?? sub.customer?.id ?? null;

  getDb()
    .prepare(
      `INSERT INTO memberships (user_id, plan, status, polar_subscription_id, polar_customer_id, current_period_end, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(user_id) DO UPDATE SET
         plan = excluded.plan,
         status = excluded.status,
         polar_subscription_id = excluded.polar_subscription_id,
         polar_customer_id = excluded.polar_customer_id,
         current_period_end = excluded.current_period_end,
         updated_at = datetime('now')`,
    )
    .run(userId, plan, status, subscriptionId, customerId, periodEnd);

  return true;
}
