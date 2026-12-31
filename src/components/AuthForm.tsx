"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

function safeNext(next: string | undefined): string {
  if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  return "/";
}

export default function AuthForm({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const isRegister = mode === "register";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(isRegister ? "/api/auth/register" : "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isRegister ? { name, email, password } : { email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
        setBusy(false);
        return;
      }
      const dest = safeNext(next);
      router.push(dest);
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="page-head">
        <span className="eyebrow">{isRegister ? "Create account" : "Welcome back"}</span>
        <h1>{isRegister ? "Join WeldAtlas" : "Log in"}</h1>
        <p className="lede">
          {isRegister
            ? "Create a free account to share tips with other welders."
            : "Log in to share tips and manage your profile."}
        </p>
      </div>

      <form onSubmit={submit} className="card" noValidate>
        {error && (
          <div className="notice notice-error" role="alert" style={{ marginBottom: 14 }}>
            {error}
          </div>
        )}

        {isRegister && (
          <div className="field">
            <label htmlFor="auth-name">Name</label>
            <input
              id="auth-name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              placeholder="Name shown on your tips"
              required
            />
          </div>
        )}

        <div className="field">
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={isRegister ? "new-password" : "current-password"}
            placeholder={isRegister ? "At least 8 characters" : "Your password"}
            minLength={isRegister ? 8 : undefined}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={busy} style={{ width: "100%" }}>
          {busy ? "Please wait..." : isRegister ? "Create account" : "Log in"}
        </button>

        <p className="muted small" style={{ margin: "14px 0 0", textAlign: "center" }}>
          {isRegister ? (
            <>
              Already have an account?{" "}
              <Link href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}>Log in</Link>
            </>
          ) : (
            <>
              New to WeldAtlas?{" "}
              <Link href={next ? `/register?next=${encodeURIComponent(next)}` : "/register"}>
                Create an account
              </Link>
            </>
          )}
        </p>
      </form>
    </div>
  );
}
