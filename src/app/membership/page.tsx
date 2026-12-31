import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { ALLOYS } from "@/data/alloys";
import { LEARN_GUIDES } from "@/data/learn";
import { getDb } from "@/lib/db";
import {
  getMembership,
  membershipIsActive,
  type MembershipRow,
} from "@/lib/membership";
import { PLANS } from "@/lib/plans";
import { planLabel } from "@/lib/plans";
import { membershipsReady } from "@/lib/polar";
import ManageBillingButton from "@/components/ManageBillingButton";
import PlanButtons from "@/components/PlanButtons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "The alloy library and Learn guides are free for everyone. A membership unlocks Tips and tricks: $9 per month or $79 per year.",
};

function formatDate(value: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function statusText(membership: MembershipRow | null): string {
  if (!membership) return "";
  const end = formatDate(membership.current_period_end);
  const plan = planLabel(membership.plan).toLowerCase();
  if (membership.status === "active" || membership.status === "trialing") {
    return end
      ? `Your ${plan} plan is active. It renews on ${end}.`
      : `Your ${plan} plan is active.`;
  }
  if (membership.status === "past_due") {
    return end
      ? `We could not take the last payment. Your access continues until ${end}. Update your payment method to keep it.`
      : "We could not take the last payment. Update your payment method to keep access.";
  }
  if (membership.status === "canceled") {
    return end
      ? `Your membership is canceled and ends on ${end}.`
      : "Your membership is canceled.";
  }
  return "Your membership is not active.";
}

export default async function MembershipPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;
  const user = await getCurrentUser();
  const membership = user ? getMembership(user.id) : null;
  const isAdmin = user?.role === "admin";
  const isMember = isAdmin || membershipIsActive(membership);
  const ready = membershipsReady();

  const db = getDb();
  const tipCount = (
    db.prepare("SELECT COUNT(*) AS n FROM tips WHERE status = 'approved'").get() as { n: number }
  ).n;
  const alloyCount = ALLOYS.length;
  const guideCount = LEARN_GUIDES.length;

  return (
    <div className="container">
      <div className="page-head">
        <span className="eyebrow">Membership</span>
        <h1>Tricks of the trade, from welders who do the work</h1>
        <p className="lede">
          The alloy library and the Learn guides are free for everyone. A membership unlocks the
          Tips and tricks page, where working welders share the small habits that save time and
          stop defects.
        </p>
      </div>

      {checkout === "success" && !isMember && (
        <div className="notice notice-good" style={{ marginBottom: 18 }}>
          <strong>Payment received.</strong> Your membership can take a moment to show up. Refresh
          this page in a few seconds.
        </div>
      )}

      {isMember ? (
        <div className="card card-accent" style={{ marginBottom: 24 }}>
          <div className="spread" style={{ marginBottom: 8 }}>
            <h2 style={{ margin: 0 }}>You have full access</h2>
            <span className="badge badge-good">
              {isAdmin ? "Admin" : `${planLabel(membership?.plan)} member`}
            </span>
          </div>
          {isAdmin ? (
            <p className="muted small" style={{ margin: 0 }}>
              You are the admin. You can see and review every tip.
            </p>
          ) : (
            <>
              <p className="muted small" style={{ marginTop: 0 }}>
                {statusText(membership)}
              </p>
              <div className="row">
                <Link href="/tips" className="btn btn-primary">
                  Open Tips and tricks
                </Link>
                {membership?.polar_customer_id && <ManageBillingButton />}
              </div>
            </>
          )}
        </div>
      ) : (
        <>
          {!ready && (
            <div className="notice notice-warn" style={{ marginBottom: 18 }}>
              <strong>Payments are not switched on yet.</strong> Monthly and annual memberships
              will be ready soon. The alloy library and Learn guides are free to use now.
            </div>
          )}

          <div className="grid cols-2" style={{ marginBottom: 18 }}>
            {PLANS.map((plan) => (
              <div key={plan.key} className={plan.highlight ? "card card-accent" : "card"}>
                <div className="spread" style={{ marginBottom: 6 }}>
                  <h2 style={{ margin: 0 }}>{plan.name}</h2>
                  {plan.highlight && <span className="badge badge-accent">{plan.highlight}</span>}
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 34, lineHeight: 1 }}>{plan.price}</strong>
                  <span className="muted small">{plan.billing}</span>
                </div>
                <p className="muted small">{plan.note}</p>
                <PlanButtons
                  plans={[{ key: plan.key, cta: plan.cta }]}
                  loggedIn={Boolean(user)}
                />
              </div>
            ))}
          </div>

          <p className="faint small" style={{ marginBottom: 24 }}>
            Prices are in US dollars. Card payments are handled by our billing partner, Polar. You
            can cancel at any time from your profile.
            {!user && (
              <>
                {" "}
                <Link href="/login?next=/membership" style={{ fontWeight: 700 }}>
                  Log in
                </Link>{" "}
                or{" "}
                <Link href="/register?next=/membership" style={{ fontWeight: 700 }}>
                  create a free account
                </Link>{" "}
                first. A free account can look up everything in the alloy library and Learn
                guides.
              </>
            )}
          </p>
        </>
      )}

      <section className="block">
        <h2>What is free and what is paid</h2>
        <div className="grid cols-2">
          <div className="card">
            <div className="spread" style={{ marginBottom: 6 }}>
              <h3 style={{ margin: 0 }}>Free for everyone</h3>
              <span className="badge badge-good">Free</span>
            </div>
            <ul className="clean-list">
              <li>
                <strong>Alloy library.</strong> {alloyCount} common alloys with uses, filler
                metals, starting settings, preheat, defects and safety.
              </li>
              <li>
                <strong>Learn guides.</strong> {guideCount} beginner guides on reading a weld,
                common defects, picking an alloy and staying safe.
              </li>
              <li>No account needed. Common welding knowledge stays open to all.</li>
            </ul>
          </div>
          <div className="card">
            <div className="spread" style={{ marginBottom: 6 }}>
              <h3 style={{ margin: 0 }}>Members only</h3>
              <span className="badge badge-accent">Paid</span>
            </div>
            <ul className="clean-list">
              <li>
                <strong>Tips and tricks.</strong> {tipCount} shop-floor tips from working welders,
                with filters by alloy and process.
              </li>
              <li>
                <strong>Share your own tips.</strong> Members can send tips for review and get the
                credit under their name.
              </li>
              <li>
                <strong>$9 per month or $79 per year.</strong> Cancel at any time. Access lasts to
                the end of the paid period.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="notice notice-warn">
          <strong>Read this first.</strong> All amps, volts and gas flows in WeldAtlas are general
          starting points. Real jobs depend on thickness, joint, position, filler and code. Always
          follow the procedure for your job and the filler metal maker&apos;s instructions.
        </div>
      </section>
    </div>
  );
}
