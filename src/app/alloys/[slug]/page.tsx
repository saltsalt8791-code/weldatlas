import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALLOYS, getAlloy } from "@/data/alloys";
import { FAMILY_NAMES, PROCESS_LABELS, type ProcessKey } from "@/data/types";
import { getDb, type TipRow } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { hasTipsAccess } from "@/lib/membership";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return ALLOYS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const alloy = getAlloy(slug);
  if (!alloy) return { title: "Alloy not found" };
  return { title: alloy.name, description: alloy.summary.slice(0, 160) };
}

export default async function AlloyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const alloy = getAlloy(slug);
  if (!alloy) notFound();

  const user = await getCurrentUser();
  const allowed = hasTipsAccess(user);
  const db = getDb();
  const tipCount = (
    db.prepare("SELECT COUNT(*) AS n FROM tips WHERE status = 'approved' AND alloy_slug = ?").get(alloy.slug) as {
      n: number;
    }
  ).n;
  const tips = allowed
    ? (db
        .prepare(
          "SELECT * FROM tips WHERE status = 'approved' AND alloy_slug = ? ORDER BY reviewed_at DESC, id DESC",
        )
        .all(alloy.slug) as TipRow[])
    : [];

  return (
    <div className="container" style={{ maxWidth: 920 }}>
      <Link href="/alloys" className="back-link">
        ← All alloys
      </Link>

      <header className="detail-head">
        <div className="row" style={{ gap: 8, marginBottom: 10 }}>
          <span className="badge badge-accent">{FAMILY_NAMES[alloy.family]}</span>
          {alloy.alsoKnownAs?.map((n) => (
            <span key={n} className="badge">
              {n}
            </span>
          ))}
        </div>
        <h1>{alloy.name}</h1>
        <p className="lede" style={{ marginBottom: 0 }}>
          {alloy.summary}
        </p>
      </header>

      <section className="block" style={{ marginTop: 0 }}>
        <h2>Common uses</h2>
        <ul className="plain-list">
          {alloy.commonUses.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>Welding processes that suit it</h2>
        <div className="grid cols-2">
          {alloy.processes.map((p) => (
            <div key={p.process} className="card" style={{ padding: 14 }}>
              <h3 style={{ fontSize: "1.02rem", marginBottom: 4, color: "var(--accent-2)" }}>{p.process}</h3>
              <p className="small" style={{ margin: 0, color: "var(--muted)" }}>
                {p.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <h2>Filler metal suggestions</h2>
        <div className="stack">
          {alloy.fillerMetals.map((f) => (
            <div key={f.name} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <span className="badge badge-accent" style={{ alignSelf: "flex-start", marginTop: 2 }}>
                {f.name}
              </span>
              <span className="muted small" style={{ flex: "1 1 280px" }}>
                {f.note}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <h2>Starting settings</h2>
        <div className="notice notice-warn" style={{ marginBottom: 14 }}>
          These values are general starting points, not a welding procedure. Thickness, joint type,
          position and filler all change the right settings. Follow the procedure for your job.
        </div>
        {alloy.settings.map((s) => (
          <div key={s.process} className="setting">
            <div className="setting-name">{s.process}</div>
            <dl className="setting-grid" style={{ margin: 0 }}>
              <div>
                <dt>Amperage</dt>
                <dd>{s.amperage}</dd>
              </div>
              <div>
                <dt>Voltage</dt>
                <dd>{s.voltage}</dd>
              </div>
              <div>
                <dt>Gas</dt>
                <dd>{s.gas}</dd>
              </div>
            </dl>
            {s.note && <p className="note">{s.note}</p>}
          </div>
        ))}
      </section>

      <section className="block">
        <h2>Preheat notes</h2>
        <ul className="plain-list">
          {alloy.preheat.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>Post-weld notes</h2>
        <ul className="plain-list">
          {alloy.postWeld.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>Common defects and how to avoid them</h2>
        {alloy.defects.map((d) => (
          <div key={d.defect} className="defect">
            <h4>{d.defect}</h4>
            <p>
              <b>Cause:</b> {d.cause}
            </p>
            <p>
              <b>How to avoid it:</b> {d.fix}
            </p>
          </div>
        ))}
      </section>

      <section className="block">
        <h2>Safety notes</h2>
        <ul className="plain-list">
          {alloy.safety.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      {!allowed && tipCount > 0 && (
        <section className="block">
          <div className="notice">
            <strong>Members-only tips.</strong> {tipCount} {tipCount === 1 ? "tip is" : "tips are"}{" "}
            available for this alloy in the WeldAtlas membership.{" "}
            <Link href="/membership">See membership plans →</Link>
          </div>
        </section>
      )}

      {allowed && tips.length > 0 && (
        <section className="block">
          <h2>Tips for this alloy</h2>
          <div className="grid cols-2">
            {tips.map((t) => (
              <div key={t.id} className="card tip-card">
                <h3>{t.title}</h3>
                <p className="tip-body small">{t.body}</p>
                <div className="tip-meta">
                  {t.process && (
                    <span className="badge badge-accent">
                      {PROCESS_LABELS[t.process as ProcessKey] ?? t.process}
                    </span>
                  )}
                  <span className="badge">by {t.author_name}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 12 }}>
            <Link href="/tips">See all tips →</Link>
          </p>
        </section>
      )}
    </div>
  );
}
