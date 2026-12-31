import type { Metadata } from "next";
import Link from "next/link";
import { LEARN_GUIDES } from "@/data/learn";

export const metadata: Metadata = {
  title: "Learn",
  description: "Short beginner guides on reading a weld, common defects, picking an alloy and welding safety.",
};

export default function LearnPage() {
  return (
    <div className="container">
      <div className="page-head">
        <span className="eyebrow">Learn</span>
        <h1>Guides for new welders</h1>
        <p className="lede">
          Short guides in plain English. Read one before your next shift. Each takes only a few
          minutes.
        </p>
      </div>

      <div className="grid cols-2">
        {LEARN_GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/learn/${g.slug}`}
            className="card"
            style={{ display: "block", color: "inherit" }}
          >
            <span className="badge badge-accent" style={{ marginBottom: 10 }}>
              {g.readMinutes} min read
            </span>
            <h3>
              <span className="card-title-link">{g.title}</span>
            </h3>
            <p className="muted small" style={{ marginBottom: 10 }}>
              {g.summary}
            </p>
            <span className="small" style={{ fontWeight: 700, color: "var(--accent-2)" }}>
              Read the guide →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
