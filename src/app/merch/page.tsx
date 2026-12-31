import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Merch",
  description:
    "WeldAtlas merchandise is coming soon. Pricing will be available later.",
};

export default function MerchPage() {
  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <div className="page-head">
        <span className="eyebrow">Merch</span>
        <h1>WeldAtlas merchandise</h1>
        <p className="lede">
          WeldAtlas shirts, hoodies and stickers are on the way. Pricing will be available later.
        </p>
      </div>

      <div className="notice notice-warn" style={{ marginBottom: 22 }}>
        <strong>Coming soon.</strong> Merch is not for sale yet. Check this page later for pricing
        and ordering.
      </div>

      <p className="muted small">
        In the meantime, look up a metal in the <Link href="/alloys">alloy library</Link>, read the{" "}
        <Link href="/learn">Learn guides</Link> or see{" "}
        <Link href="/membership">membership</Link>.
      </p>
    </div>
  );
}
