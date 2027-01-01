import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import {
  getShare,
  listCertificationViews,
  listWelds,
  todayStr,
} from "@/lib/continuity";
import ContinuityManager from "@/components/ContinuityManager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Weld continuity",
  description:
    "Track your welding certifications, log the welds you make and share a current weld continuity report with QA.",
};

export default async function ContinuityPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/continuity");

  const certs = listCertificationViews(user.id);
  const welds = listWelds(user.id, 200);
  const share = getShare(user.id);

  return (
    <div className="container" style={{ maxWidth: 980 }}>
      <div className="page-head">
        <span className="eyebrow">Weld continuity</span>
        <h1>Keep your certifications current</h1>
        <p className="lede">
          Upload the welding certifications you hold, log the welds you make, and see where each
          certification stands. Send a live report to any QA department, wherever you work.
        </p>
      </div>

      <ContinuityManager
        welderName={user.name}
        today={todayStr()}
        certs={certs}
        welds={welds}
        initialToken={share?.token ?? null}
      />
    </div>
  );
}
