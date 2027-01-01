import type { Metadata } from "next";
import Link from "next/link";
import { getQaReport, summaryCounts } from "@/lib/continuity";
import { continuityNote, formatDate } from "@/lib/continuityFormat";
import ReportActions from "@/components/ReportActions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Weld continuity report",
  robots: { index: false, follow: false },
};

function parts(...values: (string | null | undefined)[]): string {
  const text = values.filter(Boolean).join(" · ");
  return text || "—";
}

export default async function ContinuityReportPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const report = getQaReport(token);

  if (!report) {
    return (
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="card">
          <h1>Report link is not valid</h1>
          <p className="muted">
            This link is wrong, or the welder turned it off. Ask the welder to send you a new
            report link.
          </p>
          <Link href="/" className="btn btn-primary">
            Go to WeldAtlas
          </Link>
        </div>
      </div>
    );
  }

  const counts = summaryCounts(report.certs);

  return (
    <div className="container" style={{ maxWidth: 1020 }}>
      <div className="spread no-print" style={{ marginBottom: 14 }}>
        <Link href="/continuity" className="back-link" style={{ marginBottom: 0 }}>
          ← Weld continuity
        </Link>
        <ReportActions csvHref={`/api/continuity/report/${token}/csv`} />
      </div>

      <article className="report">
        <header className="spread" style={{ alignItems: "flex-start", marginBottom: 6 }}>
          <div>
            <span className="eyebrow">WeldAtlas</span>
            <h1 style={{ marginBottom: 4 }}>Weld continuity report</h1>
            <p className="muted" style={{ margin: 0 }}>
              {report.welder.name} · {report.welder.email}
            </p>
          </div>
          <div className="small muted" style={{ textAlign: "right" }}>
            <div>
              <strong>Generated:</strong> {formatDate(report.generatedOn)}
            </div>
            <div>
              <strong>Certifications:</strong> {counts.total}
            </div>
            <div>
              <strong>Current:</strong> {counts.current}
            </div>
            <div>
              <strong>Need attention:</strong> {counts.dueSoon + counts.lapsed}
            </div>
            <div>
              <strong>Welds logged:</strong> {report.welds.length}
            </div>
          </div>
        </header>

        <p className="muted small">
          This report lists the welding certifications the welder has on file and the welds logged
          in WeldAtlas. Continuity status is calculated from the latest counted weld and the
          continuity period for each certification.
        </p>

        <h2>Certifications and continuity status</h2>
        {report.certs.length === 0 ? (
          <p className="muted small">No certifications are on file.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Certification</th>
                  <th>Process / position</th>
                  <th>Certificate no. / issued by</th>
                  <th>Issued</th>
                  <th>Expires</th>
                  <th>Last counted weld</th>
                  <th>Continuity due</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {report.certs.map(({ cert, status }) => (
                  <tr key={cert.id}>
                    <td>
                      <strong>{cert.title}</strong>
                      {cert.notes ? (
                        <div className="faint small" style={{ whiteSpace: "pre-wrap" }}>
                          {cert.notes}
                        </div>
                      ) : null}
                    </td>
                    <td>{parts(cert.process, cert.positions)}</td>
                    <td>{parts(cert.cert_number, cert.issuing_body)}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{formatDate(cert.issue_date)}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {cert.expires_at ? formatDate(cert.expires_at) : "No expiry"}
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>{formatDate(status.lastWeldOn)}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {formatDate(status.deadline)}
                      <div className="faint small">{continuityNote(status)}</div>
                    </td>
                    <td>
                      <span className={`badge ${status.badge}`}>{status.label}</span>
                      <div className="faint small">
                        {status.weldCount} weld{status.weldCount === 1 ? "" : "s"} counted ·{" "}
                        {cert.continuity_months}-month period
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {report.certs.some((c) => c.hasFile) && (
          <>
            <h2>Certificate documents</h2>
            <ul className="plain-list small">
              {report.certs
                .filter((c) => c.hasFile)
                .map(({ cert }) => (
                  <li key={cert.id}>
                    <a
                      href={`/api/continuity/report/${token}/certifications/${cert.id}/file`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {cert.title} — {cert.file_name}
                    </a>
                  </li>
                ))}
            </ul>
          </>
        )}

        <h2>Weld log</h2>
        {report.welds.length === 0 ? (
          <p className="muted small">No welds are logged yet.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Certification</th>
                  <th>Process / position</th>
                  <th>Company / project</th>
                  <th>WPS</th>
                  <th>Filler</th>
                  <th>Base metal / thickness</th>
                  <th>Joint</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {report.welds.map((w) => (
                  <tr key={w.id}>
                    <td style={{ whiteSpace: "nowrap" }}>{formatDate(w.performed_on)}</td>
                    <td>{w.cert_title ?? "—"}</td>
                    <td>{parts(w.process, w.position)}</td>
                    <td>{parts(w.company, w.project)}</td>
                    <td>{w.wps_number || "—"}</td>
                    <td>{w.filler || "—"}</td>
                    <td>{parts(w.base_metal, w.thickness)}</td>
                    <td>{w.joint_type || "—"}</td>
                    <td>{w.notes || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <footer className="faint small" style={{ marginTop: 22, borderTop: "1px solid var(--line)", paddingTop: 10 }}>
          Continuity status comes from the welds the welder logged in WeldAtlas. The 6-month period
          is a common code rule (for example ASME IX QW-322 and AWS D1.1); the period on file may
          differ. This report is a welder-kept record, not a legal certification document. QA
          should check it against the certificate documents, the applicable code and company
          records.
        </footer>
      </article>
    </div>
  );
}
