"use client";

import { useState } from "react";

export default function ManageBillingButton({
  label = "Manage subscription",
}: {
  label?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function open() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/membership/portal", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.url !== "string" || !data.url) {
        setError(data.error ?? "Could not open the billing page. Try again in a moment.");
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" className="btn" onClick={open} disabled={busy}>
        {busy ? "Opening..." : label}
      </button>
      {error && (
        <p className="small" role="alert" style={{ color: "var(--danger, #f87171)", margin: "10px 0 0" }}>
          {error}
        </p>
      )}
    </div>
  );
}
