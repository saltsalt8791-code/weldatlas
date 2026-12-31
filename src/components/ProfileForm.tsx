"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfileForm({ initialName }: { initialName: string }) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setOk(null);
    try {
      const payload: Record<string, string> = { name };
      if (newPassword) {
        payload.currentPassword = currentPassword;
        payload.newPassword = newPassword;
      }
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Could not save. Try again.");
        setBusy(false);
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setOk(newPassword ? "Saved. Your password was changed." : "Profile saved.");
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="card" noValidate>
      {error && (
        <div className="notice notice-error" role="alert" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}
      {ok && (
        <div className="notice notice-good" role="status" style={{ marginBottom: 14 }}>
          {ok}
        </div>
      )}

      <div className="field">
        <label htmlFor="profile-name">Display name</label>
        <input
          id="profile-name"
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />
        <span className="faint small">This name shows on tips you share.</span>
      </div>

      <hr className="sep" />
      <h3>Change password</h3>
      <p className="muted small">Leave these blank to keep your current password.</p>

      <div className="field">
        <label htmlFor="profile-current">Current password</label>
        <input
          id="profile-current"
          className="input"
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          autoComplete="current-password"
        />
      </div>
      <div className="field">
        <label htmlFor="profile-new">New password</label>
        <input
          id="profile-new"
          className="input"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          autoComplete="new-password"
          placeholder="At least 8 characters"
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? "Saving..." : "Save profile"}
      </button>
    </form>
  );
}
