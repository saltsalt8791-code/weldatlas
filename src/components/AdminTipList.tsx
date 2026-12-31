"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export interface AdminTipView {
  id: number;
  title: string;
  body: string;
  authorName: string;
  alloySlug: string | null;
  alloyName: string | null;
  process: string | null;
  processLabel: string | null;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

type Tab = "pending" | "approved" | "rejected";

const STATUS_BADGE: Record<string, string> = {
  pending: "badge-warn",
  approved: "badge-good",
  rejected: "badge-bad",
};

export default function AdminTipList({
  initialTips,
  alloyOptions,
  processOptions,
}: {
  initialTips: AdminTipView[];
  alloyOptions: { slug: string; name: string }[];
  processOptions: { key: string; label: string }[];
}) {
  const router = useRouter();
  const [tips, setTips] = useState(initialTips);
  const [tab, setTab] = useState<Tab>("pending");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const counts = useMemo(
    () => ({
      pending: tips.filter((t) => t.status === "pending").length,
      approved: tips.filter((t) => t.status === "approved").length,
      rejected: tips.filter((t) => t.status === "rejected").length,
    }),
    [tips],
  );

  const visible = tips.filter((t) => t.status === tab);

  async function patch(id: number, payload: Record<string, unknown>) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/tips/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Action failed. Try again.");
        return false;
      }
      const updated = data.tip;
      setTips((prev) =>
        prev.map((t) =>
          t.id === id
            ? {
                ...t,
                title: updated.title,
                body: updated.body,
                alloySlug: updated.alloy_slug,
                alloyName: alloyOptions.find((a) => a.slug === updated.alloy_slug)?.name ?? null,
                process: updated.process,
                processLabel:
                  processOptions.find((p) => p.key === updated.process)?.label ?? updated.process,
                status: updated.status,
              }
            : t,
        ),
      );
      router.refresh();
      return true;
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
      return false;
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <div className="chips" role="tablist" aria-label="Tip status" style={{ marginBottom: 16 }}>
        {(["pending", "approved", "rejected"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            className={`chip ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t === "pending" ? "Waiting for review" : t === "approved" ? "Approved" : "Rejected"} (
            {counts[t]})
          </button>
        ))}
      </div>

      {error && (
        <div className="notice notice-error" role="alert" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="empty">
          {tab === "pending"
            ? "No tips are waiting for review."
            : tab === "approved"
              ? "No approved tips yet."
              : "No rejected tips."}
        </div>
      ) : (
        <div className="stack">
          {visible.map((t) =>
            editingId === t.id ? (
              <EditCard
                key={t.id}
                tip={t}
                alloyOptions={alloyOptions}
                processOptions={processOptions}
                busy={busyId === t.id}
                onCancel={() => setEditingId(null)}
                onSave={async (values) => {
                  const ok = await patch(t.id, { action: "edit", ...values });
                  if (ok) setEditingId(null);
                }}
              />
            ) : (
              <article key={t.id} className="card">
                <div className="spread" style={{ alignItems: "flex-start" }}>
                  <div>
                    <h3 style={{ marginBottom: 4 }}>{t.title}</h3>
                    <div className="faint small">
                      by {t.authorName} · {t.createdAt} UTC
                    </div>
                  </div>
                  <span className={`badge ${STATUS_BADGE[t.status]}`}>{t.status}</span>
                </div>
                <p className="tip-body" style={{ marginTop: 10 }}>
                  {t.body}
                </p>
                <div className="tip-meta">
                  {t.processLabel && <span className="badge badge-accent">{t.processLabel}</span>}
                  {t.alloyName && <span className="badge">{t.alloyName}</span>}
                </div>
                <div className="row" style={{ marginTop: 14 }}>
                  {t.status !== "approved" && (
                    <button
                      type="button"
                      className="btn btn-sm btn-good"
                      disabled={busyId === t.id}
                      onClick={() => patch(t.id, { action: "approve" })}
                    >
                      Approve
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-sm"
                    disabled={busyId === t.id}
                    onClick={() => setEditingId(t.id)}
                  >
                    Edit
                  </button>
                  {t.status !== "rejected" && (
                    <button
                      type="button"
                      className="btn btn-sm btn-bad"
                      disabled={busyId === t.id}
                      onClick={() => patch(t.id, { action: "reject" })}
                    >
                      Reject
                    </button>
                  )}
                </div>
              </article>
            ),
          )}
        </div>
      )}
    </div>
  );
}

function EditCard({
  tip,
  alloyOptions,
  processOptions,
  busy,
  onCancel,
  onSave,
}: {
  tip: AdminTipView;
  alloyOptions: { slug: string; name: string }[];
  processOptions: { key: string; label: string }[];
  busy: boolean;
  onCancel: () => void;
  onSave: (values: { title: string; body: string; alloySlug: string | null; process: string | null }) => void;
}) {
  const [title, setTitle] = useState(tip.title);
  const [body, setBody] = useState(tip.body);
  const [alloySlug, setAlloySlug] = useState(tip.alloySlug ?? "");
  const [process, setProcess] = useState(tip.process ?? "");

  return (
    <form
      className="card card-accent"
      onSubmit={(e) => {
        e.preventDefault();
        onSave({
          title,
          body,
          alloySlug: alloySlug || null,
          process: process || null,
        });
      }}
    >
      <div className="row" style={{ marginBottom: 10 }}>
        <span className="badge badge-accent">Editing tip #{tip.id}</span>
        <span className="faint small">by {tip.authorName}</span>
      </div>
      <div className="field">
        <label htmlFor={`edit-title-${tip.id}`}>Title</label>
        <input
          id={`edit-title-${tip.id}`}
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
        />
      </div>
      <div className="field">
        <label htmlFor={`edit-body-${tip.id}`}>Tip text</label>
        <textarea
          id={`edit-body-${tip.id}`}
          className="textarea"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={1500}
          required
        />
      </div>
      <div className="grid cols-2" style={{ gap: 12 }}>
        <div className="field">
          <label htmlFor={`edit-alloy-${tip.id}`}>Alloy</label>
          <select
            id={`edit-alloy-${tip.id}`}
            className="select"
            value={alloySlug}
            onChange={(e) => setAlloySlug(e.target.value)}
          >
            <option value="">Any alloy / general</option>
            {alloyOptions.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`edit-process-${tip.id}`}>Process</label>
          <select
            id={`edit-process-${tip.id}`}
            className="select"
            value={process}
            onChange={(e) => setProcess(e.target.value)}
          >
            <option value="">Any process / general</option>
            {processOptions.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="row">
        <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
          {busy ? "Saving..." : "Save changes"}
        </button>
        <button type="button" className="btn btn-sm" onClick={onCancel} disabled={busy}>
          Cancel
        </button>
      </div>
    </form>
  );
}
