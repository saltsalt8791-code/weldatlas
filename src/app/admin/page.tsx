import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getDb, type TipRow } from "@/lib/db";
import { ALLOYS } from "@/data/alloys";
import { PROCESS_KEYS, PROCESS_LABELS, type ProcessKey } from "@/data/types";
import AdminTipList, { type AdminTipView } from "@/components/AdminTipList";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/admin");

  if (user.role !== "admin") {
    return (
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="card">
          <h1>Admins only</h1>
          <p className="muted">
            This page is for the WeldAtlas admin. You are logged in as {user.email}.
          </p>
          <Link href="/" className="btn">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  const rows = getDb().prepare("SELECT * FROM tips ORDER BY id DESC").all() as TipRow[];
  const alloyOptions = ALLOYS.map((a) => ({ slug: a.slug, name: a.name })).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const processOptions = PROCESS_KEYS.map((k) => ({ key: k, label: PROCESS_LABELS[k] }));

  const tips: AdminTipView[] = rows.map((r) => ({
    id: r.id,
    title: r.title,
    body: r.body,
    authorName: r.author_name,
    alloySlug: r.alloy_slug,
    alloyName: alloyOptions.find((a) => a.slug === r.alloy_slug)?.name ?? null,
    process: r.process,
    processLabel: r.process ? PROCESS_LABELS[r.process as ProcessKey] ?? r.process : null,
    status: r.status,
    createdAt: r.created_at,
  }));

  const userCount = (getDb().prepare("SELECT COUNT(*) AS n FROM users").get() as { n: number }).n;

  return (
    <div className="container">
      <div className="page-head">
        <span className="eyebrow">Admin</span>
        <h1>Review tips</h1>
        <p className="lede">
          Approve, edit or reject tips before they show on the public tips page. Logged in as{" "}
          {user.email}. {userCount} registered {userCount === 1 ? "account" : "accounts"}.
        </p>
      </div>

      <AdminTipList
        initialTips={tips}
        alloyOptions={alloyOptions}
        processOptions={processOptions}
      />
    </div>
  );
}
