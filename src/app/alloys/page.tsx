import type { Metadata } from "next";
import { ALLOYS } from "@/data/alloys";
import AlloyExplorer from "@/components/AlloyExplorer";

export const metadata: Metadata = {
  title: "Alloy library",
  description: "Search and filter welding alloys by family, filler metal, settings, defects and safety.",
};

export default async function AlloysPage({
  searchParams,
}: {
  searchParams: Promise<{ family?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="container">
      <div className="page-head">
        <span className="eyebrow">Alloy library</span>
        <h1>Find your metal</h1>
        <p className="lede">
          A starter set of the most commonly welded alloys, grouped by family. Every page lists
          uses, suited processes, filler metal, starting settings, preheat, common defects and
          safety notes.
        </p>
      </div>

      <div className="notice notice-warn" style={{ marginBottom: 18 }}>
        <strong>Starting points only.</strong> Amps, volts and gas flows shown here are general
        starting points. Always follow the procedure for your job and the filler metal maker&apos;s
        instructions.
      </div>

      <AlloyExplorer alloys={ALLOYS} initialFamily={params.family ?? "all"} />

      <p className="faint small" style={{ marginTop: 24 }}>
        WeldAtlas is starting with {ALLOYS.length} common alloys. More alloys will be added over
        time. Missing one you weld every day? Tell Salt.
      </p>
    </div>
  );
}
