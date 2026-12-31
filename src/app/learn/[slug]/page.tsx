import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LEARN_GUIDES, getGuide } from "@/data/learn";
import GuideFigure from "@/components/GuideFigure";
import SymbolQuiz from "@/components/SymbolQuiz";

export function generateStaticParams() {
  return LEARN_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  return { title: guide.title, description: guide.summary };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const others = LEARN_GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <Link href="/learn" className="back-link">
        ← All guides
      </Link>
      <header className="detail-head">
        <span className="badge badge-accent" style={{ marginBottom: 10 }}>
          {guide.readMinutes} min read
        </span>
        <h1>{guide.title}</h1>
        <p className="lede" style={{ marginBottom: 0 }}>
          {guide.summary}
        </p>
      </header>

      <div className="prose">
        {guide.sections.map((s) => (
          <section key={s.heading} className="block" style={{ marginTop: 22 }}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.figure && <GuideFigure id={s.figure} />}
            {s.bullets && (
              <ul className="plain-list">
                {s.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {guide.slug === "reading-weld-symbols" && <SymbolQuiz />}

      <section className="block">
        <h2>Keep reading</h2>
        <div className="grid cols-2">
          {others.map((g) => (
            <Link
              key={g.slug}
              href={`/learn/${g.slug}`}
              className="card"
              style={{ display: "block", color: "inherit" }}
            >
              <h3 style={{ fontSize: "1.02rem" }}>
                <span className="card-title-link">{g.title}</span>
              </h3>
              <p className="muted small" style={{ margin: 0 }}>
                {g.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
