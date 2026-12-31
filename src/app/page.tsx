import Link from "next/link";
import { ALLOYS } from "@/data/alloys";
import { FAMILIES } from "@/data/types";
import { LEARN_GUIDES } from "@/data/learn";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";
export default function HomePage() {
  const tipCount = (
    getDb().prepare("SELECT COUNT(*) AS n FROM tips WHERE status = 'approved'").get() as { n: number }
  ).n;

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">For welders, students and instructors</span>
            <h1>
              Know your metal. <span className="hot">Lay a better bead.</span>
            </h1>
            <p className="lede">
              WeldAtlas is a field guide for the shop floor. Look up an alloy, get filler metal and
              starting settings, learn from short tips, and build your skills with plain-English
              guides.
            </p>
            <div className="row" style={{ marginTop: 18 }}>
              <Link href="/alloys" className="btn btn-primary">
                Open the alloy library
              </Link>
              <Link href="/tips" className="btn">
                Browse tips
              </Link>
            </div>
            <div className="stat-row">
              <div className="stat">
                <b>{ALLOYS.length}</b>
                <span>starter alloys</span>
              </div>
              <div className="stat">
                <b>{FAMILIES.length}</b>
                <span>metal families</span>
              </div>
              <div className="stat">
                <b>{tipCount}</b>
                <span>practical tips</span>
              </div>
            </div>
          </div>

          <div className="card card-accent">
            <span className="eyebrow">Start here</span>
            <h3>New to welding?</h3>
            <p className="muted small">
              These three guides cover the basics you will use every day.
            </p>
            <ul className="clean-list" style={{ marginTop: 12 }}>
              {LEARN_GUIDES.slice(0, 3).map((g) => (
                <li key={g.slug}>
                  <Link href={`/learn/${g.slug}`} className="card-title-link" style={{ fontWeight: 700 }}>
                    {g.title}
                  </Link>
                  <div className="faint small">{g.readMinutes} min read</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="block">
        <h2>Browse by metal family</h2>
        <div className="grid cols-3">
          {FAMILIES.map((f) => {
            const count = ALLOYS.filter((a) => a.family === f.id).length;
            return (
              <Link
                key={f.id}
                href={`/alloys?family=${f.id}`}
                className="card"
                style={{ display: "block", color: "inherit" }}
              >
                <div className="spread" style={{ marginBottom: 6 }}>
                  <h3 style={{ margin: 0, color: "var(--text)" }}>{f.name}</h3>
                  <span className="badge badge-accent">{count}</span>
                </div>
                <p className="muted small" style={{ margin: 0 }}>
                  {f.blurb}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="block">
        <div className="notice notice-warn">
          <strong>Read this first.</strong> All amps, volts and gas flows in WeldAtlas are general
          starting points. Real jobs depend on thickness, joint, position, filler and code. Always
          follow the procedure for your job and the filler metal maker&apos;s instructions.
        </div>
      </section>

      <section className="block">
        <h2>What you can do here</h2>
        <div className="grid cols-3">
          <div className="card">
            <h3>Alloy library</h3>
            <p className="muted small">
              Search by name or filter by family. Each alloy page covers uses, suited processes,
              filler metal, starting settings, preheat, defects and safety.
            </p>
            <Link href="/alloys" className="small" style={{ fontWeight: 700 }}>
              Browse alloys →
            </Link>
          </div>
          <div className="card">
            <h3>
              Tips and tricks <span className="badge badge-accent">Members</span>
            </h3>
            <p className="muted small">
              Tricks of the trade from working welders. Filter by alloy or process and share your
              own tips. Membership is $9 per month or $79 per year. The alloy library and Learn
              guides stay free.
            </p>
            <Link href="/tips" className="small" style={{ fontWeight: 700 }}>
              See the tips →
            </Link>
          </div>
          <div className="card">
            <h3>Learn</h3>
            <p className="muted small">
              Short beginner guides on reading a weld, common defects, picking an alloy and staying
              safe.
            </p>
            <Link href="/learn" className="small" style={{ fontWeight: 700 }}>
              Start learning →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
