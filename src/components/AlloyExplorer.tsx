"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Alloy, FamilyId } from "@/data/types";
import { FAMILIES, FAMILY_NAMES } from "@/data/types";

export default function AlloyExplorer({
  alloys,
  initialFamily,
}: {
  alloys: Alloy[];
  initialFamily: string;
}) {
  const validInitial = FAMILIES.some((f) => f.id === initialFamily) ? initialFamily : "all";
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<string>(validInitial);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return alloys.filter((a) => {
      if (family !== "all" && a.family !== family) return false;
      if (!q) return true;
      const hay = [a.name, a.slug, ...(a.alsoKnownAs ?? []), a.summary].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [alloys, query, family]);

  return (
    <div>
      <div className="grid" style={{ gap: 12, marginBottom: 18 }}>
        <div>
          <label className="label" htmlFor="alloy-search">
            Search by name or grade
          </label>
          <input
            id="alloy-search"
            className="input"
            type="search"
            placeholder="Try 6061, 7018, Inconel, cast iron..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ marginTop: 6 }}
            autoComplete="off"
          />
        </div>
        <div className="chips" role="group" aria-label="Filter by family">
          <button
            type="button"
            className={`chip ${family === "all" ? "active" : ""}`}
            onClick={() => setFamily("all")}
          >
            All families
          </button>
          {FAMILIES.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip ${family === f.id ? "active" : ""}`}
              onClick={() => setFamily(f.id)}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      <p className="muted small" style={{ marginBottom: 12 }}>
        Showing <strong style={{ color: "var(--text)" }}>{results.length}</strong> of {alloys.length}{" "}
        alloys
        {family !== "all" ? ` in ${FAMILY_NAMES[family as FamilyId]}` : ""}.
      </p>

      {results.length === 0 ? (
        <div className="empty">
          No alloy matches that search. Try a different name or clear the filter.
        </div>
      ) : (
        <div className="grid cols-2">
          {results.map((a) => (
            <Link
              key={a.slug}
              href={`/alloys/${a.slug}`}
              className="card"
              style={{ display: "block", color: "inherit" }}
            >
              <div className="row" style={{ gap: 8, marginBottom: 8 }}>
                <span className="badge badge-accent">{FAMILY_NAMES[a.family]}</span>
              </div>
              <h3>
                <span className="card-title-link">{a.name}</span>
              </h3>
              <p className="muted small" style={{ marginBottom: 10 }}>
                {a.summary.length > 150 ? a.summary.slice(0, 150).trimEnd() + "..." : a.summary}
              </p>
              <span className="small" style={{ fontWeight: 700, color: "var(--accent-2)" }}>
                Open alloy page →
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
