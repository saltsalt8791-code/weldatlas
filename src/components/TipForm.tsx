"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TipForm({
  alloys,
  processes,
}: {
  alloys: { slug: string; name: string }[];
  processes: { key: string; label: string }[];
}) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [alloySlug, setAlloySlug] = useState("");
  const [process, setProcess] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          body,
          alloySlug: alloySlug || null,
          process: process || null,
        }),
      });
      if (res.status === 401) {
        router.push("/login?next=/tips/submit");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Could not submit the tip. Try again.");
      } else {
        setDone(true);
      }
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="card card-accent">
        <h2>Thanks for sharing</h2>
        <p className="muted">
          Your tip is waiting for an admin to review it. Once it is approved, it will show on the
          tips page under your name.
        </p>
        <div className="row">
          <Link href="/tips" className="btn btn-primary">
            Back to tips
          </Link>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setTitle("");
              setBody("");
              setAlloySlug("");
              setProcess("");
              setDone(false);
            }}
          >
            Submit another tip
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card" noValidate>
      {error && (
        <div className="notice notice-error" role="alert" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}

      <div className="field">
        <label htmlFor="tip-title">Tip title</label>
        <input
          id="tip-title"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Short and clear, for example: Keep 7018 dry"
          maxLength={100}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="tip-body">The tip</label>
        <textarea
          id="tip-body"
          className="textarea"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="What should another welder know? Say what to do and why it helps."
          maxLength={1500}
          required
        />
        <span className="faint small">{body.length} / 1500 characters</span>
      </div>

      <div className="grid cols-2" style={{ gap: 12 }}>
        <div className="field">
          <label htmlFor="tip-alloy">Alloy (optional)</label>
          <select
            id="tip-alloy"
            className="select"
            value={alloySlug}
            onChange={(e) => setAlloySlug(e.target.value)}
          >
            <option value="">Any alloy / general</option>
            {alloys.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="tip-process">Process (optional)</label>
          <select
            id="tip-process"
            className="select"
            value={process}
            onChange={(e) => setProcess(e.target.value)}
          >
            <option value="">Any process / general</option>
            {processes.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? "Sending..." : "Send tip for review"}
      </button>
      <p className="faint small" style={{ margin: "12px 0 0" }}>
        Your tip will go to an admin for review. It will not be public until it is approved.
      </p>
    </form>
  );
}
