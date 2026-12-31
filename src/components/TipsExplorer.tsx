"use client";

import { useMemo, useState } from "react";

export interface TipView {
  id: number;
  title: string;
  body: string;
  authorName: string;
  alloySlug: string | null;
  alloyName: string | null;
  process: string | null;
  processLabel: string | null;
  date: string;
}

export default function TipsExplorer({
  tips,
  alloyOptions,
  processOptions,
}: {
  tips: TipView[];
  alloyOptions: { slug: string; name: string }[];
  processOptions: { key: string; label: string }[];
}) {
  const [alloy, setAlloy] = useState("all");
  const [process, setProcess] = useState("all");

  const results = useMemo(
    () =>
      tips.filter((t) => {
        if (alloy !== "all" && t.alloySlug !== alloy) return false;
        if (process !== "all" && t.process !== process) return false;
        return true;
      }),
    [tips, alloy, process],
  );

  const active = alloy !== "all" || process !== "all";

  return (
    <div>
      <div className="grid cols-2" style={{ gap: 12, marginBottom: 8 }}>
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="tip-alloy">Filter by alloy</label>
          <select id="tip-alloy" className="select" value={alloy} onChange={(e) => setAlloy(e.target.value)}>
            <option value="all">All alloys</option>
            {alloyOptions.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="tip-process">Filter by process</label>
          <select id="tip-process" className="select" value={process} onChange={(e) => setProcess(e.target.value)}>
            <option value="all">All processes</option>
            {processOptions.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="spread" style={{ marginBottom: 14 }}>
        <p className="muted small" style={{ margin: 0 }}>
          Showing <strong style={{ color: "var(--text)" }}>{results.length}</strong> of {tips.length} tips.
        </p>
        {active && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setAlloy("all");
              setProcess("all");
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="empty">
          No tips match those filters yet. {active ? "Try clearing one filter." : "Check back soon."}
        </div>
      ) : (
        <div className="grid cols-2">
          {results.map((t) => (
            <article key={t.id} className="card tip-card">
              <h3>{t.title}</h3>
              <p className="tip-body">{t.body}</p>
              <div className="tip-meta">
                {t.processLabel && <span className="badge badge-accent">{t.processLabel}</span>}
                {t.alloyName && <span className="badge">{t.alloyName}</span>}
                <span className="badge">by {t.authorName}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
