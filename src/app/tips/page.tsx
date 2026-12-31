import type { Metadata } from "next";
import Link from "next/link";
import { getDb, type TipRow } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getAlloy } from "@/data/alloys";
import { PROCESS_KEYS, PROCESS_LABELS, type ProcessKey } from "@/data/types";
import TipsExplorer, { type TipView } from "@/components/TipsExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tips and tricks",
  description: "Short, practical welding tips. Filter by alloy or process.",
};

export default async function TipsPage() {
  const [user, rows] = await Promise.all([
    getCurrentUser(),
    Promise.resolve(
      getDb()
        .prepare("SELECT * FROM tips WHERE status = 'approved' ORDER BY reviewed_at DESC, id DESC")
        .all() as TipRow[],
    ),
  ]);

  const tips: TipView[] = rows.map((r) => {
    const alloy = getAlloy(r.alloy_slug ?? "");
    return {
      id: r.id,
      title: r.title,
      body: r.body,
      authorName: r.author_name,
      alloySlug: alloy ? alloy.slug : null,
      alloyName: alloy ? alloy.name : null,
      process: r.process,
      processLabel: r.process ? PROCESS_LABELS[r.process as ProcessKey] ?? r.process : null,
      date: r.created_at,
    };
  });

  const alloyOptions = Array.from(
    new Map(
      tips
        .filter((t) => t.alloySlug && t.alloyName)
        .map((t) => [t.alloySlug as string, t.alloyName as string]),
    ).entries(),
  )
    .map(([slug, name]) => ({ slug, name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const processOptions = PROCESS_KEYS.map((k) => ({ key: k, label: PROCESS_LABELS[k] }));

  return (
    <div className="container">
      <div className="page-head spread">
        <div>
          <span className="eyebrow">Tips and tricks</span>
          <h1>Shop-floor tips</h1>
          <p className="lede">
            Short, practical tips from welders. Filter by alloy or process to find what you need.
          </p>
        </div>
        <div>
          {user ? (
            <Link href="/tips/submit" className="btn btn-primary">
              Share a tip
            </Link>
          ) : (
            <Link href="/login?next=/tips/submit" className="btn btn-primary">
              Log in to share a tip
            </Link>
          )}
        </div>
      </div>

      <TipsExplorer tips={tips} alloyOptions={alloyOptions} processOptions={processOptions} />

      <p className="faint small" style={{ marginTop: 24 }}>
        New tips are reviewed by an admin before they are shown here. Tips are practical advice, not
        a procedure. Follow the procedure for your job.
      </p>
    </div>
  );
}
