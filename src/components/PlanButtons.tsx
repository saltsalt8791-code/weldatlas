"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { PlanKey } from "@/lib/plans";

export default function PlanButtons({
  plans,
  loggedIn,
}: {
  plans: { key: PlanKey; cta: string }[];
  loggedIn: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function join(plan: PlanKey) {
    if (!loggedIn) {
      router.push("/login?next=/membership");
      return;
    }
    setBusy(plan);
    setError(null);
    try {
      const res = await fetch("/api/membership/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      if (res.status === 401) {
        router.push("/login?next=/membership");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.url !== "string" || !data.url) {
        setError(data.error ?? "Could not start checkout. Try again in a moment.");
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div>
      {plans.map((plan) => (
        <button
          key={plan.key}
          type="button"
          className="btn btn-primary"
          onClick={() => join(plan.key)}
          disabled={busy !== null}
        >
          {busy === plan.key ? "Opening checkout..." : plan.cta}
        </button>
      ))}
      {error && (
        <p className="small" role="alert" style={{ color: "var(--danger, #f87171)", margin: "10px 0 0" }}>
          {error}
        </p>
      )}
    </div>
  );
}
