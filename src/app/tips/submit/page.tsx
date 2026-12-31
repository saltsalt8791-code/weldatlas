import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { hasTipsAccess } from "@/lib/membership";
import { ALLOYS } from "@/data/alloys";
import { PROCESS_KEYS, PROCESS_LABELS } from "@/data/types";
import TipForm from "@/components/TipForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Share a tip",
};

export default async function SubmitTipPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/tips/submit");

  if (!hasTipsAccess(user)) {
    return (
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="card">
          <h1>Sharing tips is for members</h1>
          <p className="muted">
            Tips and tricks are part of the WeldAtlas membership. Join as a member to read the
            tips and to share your own.
          </p>
          <div className="row">
            <Link href="/membership" className="btn btn-primary">
              See membership plans
            </Link>
            <Link href="/tips" className="btn">
              Back to tips
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <Link href="/tips" className="back-link">
        ← Tips
      </Link>
      <div className="page-head">
        <span className="eyebrow">Share a tip</span>
        <h1>Add a tip for the community</h1>
        <p className="lede">
          Posting as <strong style={{ color: "var(--text)" }}>{user.name}</strong>. An admin will
          review your tip before it goes public.
        </p>
      </div>
      <TipForm
        alloys={ALLOYS.map((a) => ({ slug: a.slug, name: a.name })).sort((a, b) =>
          a.name.localeCompare(b.name),
        )}
        processes={PROCESS_KEYS.map((k) => ({ key: k, label: PROCESS_LABELS[k] }))}
      />
    </div>
  );
}
