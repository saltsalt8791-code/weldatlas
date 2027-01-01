import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getDb, type TipRow } from "@/lib/db";
import {
  getMembership,
  hasTipsAccess,
  membershipIsActive,
} from "@/lib/membership";
import { planLabel } from "@/lib/plans";
import ProfileForm from "@/components/ProfileForm";
import ManageBillingButton from "@/components/ManageBillingButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Profile" };

const STATUS_BADGE: Record<string, string> = {
  pending: "badge-warn",
  approved: "badge-good",
  rejected: "badge-bad",
};

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const myTips = getDb()
    .prepare("SELECT * FROM tips WHERE user_id = ? ORDER BY id DESC")
    .all(user.id) as TipRow[];

  const membership = getMembership(user.id);
  const isAdmin = user.role === "admin";
  const isMember = hasTipsAccess(user);
  const membershipActive = membershipIsActive(membership);
  const end = membership?.current_period_end ? new Date(membership.current_period_end) : null;
  const endText =
    end && !Number.isNaN(end.getTime())
      ? end.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
      : null;

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <div className="page-head">
        <span className="eyebrow">Profile</span>
        <h1>Your account</h1>
        <p className="lede">
          {user.email} ·{" "}
          {isAdmin
            ? "Admin"
            : membershipActive
              ? `${planLabel(membership?.plan)} member`
              : "Free account"}
        </p>
      </div>

      <div className="grid" style={{ gap: 18 }}>
        <ProfileForm initialName={user.name} />

        <section className="card">
          <div className="spread" style={{ marginBottom: 8 }}>
            <h3 style={{ margin: 0 }}>Weld continuity</h3>
            <span className="badge">For welders</span>
          </div>
          <p className="muted small">
            Keep your welding certifications on file, log the welds you make, see your continuity
            status and send a current report to any QA department.
          </p>
          <Link href="/continuity" className="btn btn-sm btn-primary">
            Open weld continuity
          </Link>
        </section>

        <section className="card">
          <div className="spread" style={{ marginBottom: 8 }}>
            <h3 style={{ margin: 0 }}>Membership</h3>
            <span className={`badge ${isMember ? "badge-good" : ""}`}>
              {isAdmin
                ? "Admin"
                : membershipActive
                  ? `${planLabel(membership?.plan)} member`
                  : "Free account"}
            </span>
          </div>
          {isAdmin ? (
            <p className="muted small" style={{ margin: 0 }}>
              As the admin, you can see and review every tip.
            </p>
          ) : membershipActive ? (
            <>
              <p className="muted small">
                {membership?.status === "canceled"
                  ? `Your membership is canceled and ends on ${endText ?? "the end of the paid period"}.`
                  : membership?.status === "past_due"
                    ? `We could not take the last payment. Your access continues until ${endText ?? "the end of the paid period"}.`
                    : endText
                      ? `Your ${planLabel(membership?.plan).toLowerCase()} plan is active. It renews on ${endText}.`
                      : `Your ${planLabel(membership?.plan).toLowerCase()} plan is active.`}
              </p>
              <div className="row">
                <Link href="/tips" className="btn btn-sm btn-primary">
                  Open Tips and tricks
                </Link>
                {membership?.polar_customer_id && <ManageBillingButton />}
              </div>
            </>
          ) : (
            <>
              <p className="muted small">
                You are on the free plan. The alloy library and Learn guides are free to use.
                Tips and tricks need a membership: $9 per month or $79 per year.
              </p>
              <Link href="/membership" className="btn btn-sm btn-primary">
                See membership plans
              </Link>
            </>
          )}
        </section>

        <section className="card">
          <div className="spread" style={{ marginBottom: 8 }}>
            <h3 style={{ margin: 0 }}>Your tips</h3>
            {isMember ? (
              <Link href="/tips/submit" className="btn btn-sm btn-primary">
                Share a tip
              </Link>
            ) : (
              <Link href="/membership" className="btn btn-sm">
                Join to share
              </Link>
            )}
          </div>
          {myTips.length === 0 ? (
            <p className="muted small" style={{ margin: 0 }}>
              You have not shared a tip yet. Got a trick that saves time or stops a defect? Share it.
            </p>
          ) : (
            <ul className="clean-list" style={{ marginTop: 12 }}>
              {myTips.map((t) => (
                <li
                  key={t.id}
                  style={{ borderTop: "1px solid var(--line-soft)", paddingTop: 10 }}
                >
                  <div className="spread">
                    <strong>{t.title}</strong>
                    <span className={`badge ${STATUS_BADGE[t.status] ?? ""}`}>{t.status}</span>
                  </div>
                  <p className="muted small" style={{ margin: "4px 0 0" }}>
                    {t.body}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
