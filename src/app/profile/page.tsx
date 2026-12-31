import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getDb, type TipRow } from "@/lib/db";
import ProfileForm from "@/components/ProfileForm";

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

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <div className="page-head">
        <span className="eyebrow">Profile</span>
        <h1>Your account</h1>
        <p className="lede">
          {user.email} · {user.role === "admin" ? "Admin" : "Member"}
        </p>
      </div>

      <div className="grid" style={{ gap: 18 }}>
        <ProfileForm initialName={user.name} />

        <section className="card">
          <div className="spread" style={{ marginBottom: 8 }}>
            <h3 style={{ margin: 0 }}>Your tips</h3>
            <Link href="/tips/submit" className="btn btn-sm btn-primary">
              Share a tip
            </Link>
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
