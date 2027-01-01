"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PROCESS_KEYS, PROCESS_LABELS, type ProcessKey } from "@/data/types";
import type { CertificationView, WeldLogView } from "@/lib/continuity";
import { continuityNote, formatDate } from "@/lib/continuityFormat";

const MONTH_OPTIONS = [6, 12, 24];

function processLabel(process: string): string {
  return PROCESS_LABELS[process as ProcessKey] ?? process;
}

export default function ContinuityManager({
  welderName,
  today,
  certs,
  welds,
  initialToken,
}: {
  welderName: string;
  today: string;
  certs: CertificationView[];
  welds: WeldLogView[];
  initialToken: string | null;
}) {
  const router = useRouter();

  const [origin, setOrigin] = useState("");
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  /* ---------- Share link ---------- */
  const [shareToken, setShareToken] = useState<string | null>(initialToken);
  const [shareBusy, setShareBusy] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const shareLink = shareToken ? `${origin}/continuity/report/${shareToken}` : "";
  const mailtoHref = shareToken
    ? `mailto:?subject=${encodeURIComponent(`Weld continuity report - ${welderName}`)}&body=${encodeURIComponent(
        `Hello,\n\nHere is my current weld continuity report for review:\n${shareLink || `/continuity/report/${shareToken}`}\n\nOpen the link to view the report, print or save it as a PDF, download the CSV, or open my certificate files.\n\nRegards,\n${welderName}`,
      )}`
    : "#";

  async function changeShare(rotate: boolean) {
    setShareBusy(true);
    setShareError(null);
    setCopied(false);
    try {
      const res = await fetch("/api/continuity/share", { method: rotate ? "PUT" : "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setShareError(data.error ?? "Could not update the share link. Try again.");
      } else {
        setShareToken(data.token ?? null);
        router.refresh();
      }
    } catch {
      setShareError("Could not reach the server. Check your connection and try again.");
    } finally {
      setShareBusy(false);
    }
  }

  async function turnOffShare() {
    if (!window.confirm("Turn off the share link? Any QA team with the current link will lose access.")) {
      return;
    }
    setShareBusy(true);
    setShareError(null);
    setCopied(false);
    try {
      const res = await fetch("/api/continuity/share", { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setShareError(data.error ?? "Could not turn off the link. Try again.");
      } else {
        setShareToken(null);
        router.refresh();
      }
    } catch {
      setShareError("Could not reach the server. Check your connection and try again.");
    } finally {
      setShareBusy(false);
    }
  }

  async function copyLink() {
    if (!shareLink) return;
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
    } catch {
      setShareError("Could not copy the link. Select the link text and copy it by hand.");
    }
  }

  /* ---------- Add a certification ---------- */
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [process, setProcess] = useState("");
  const [certNumber, setCertNumber] = useState("");
  const [issuingBody, setIssuingBody] = useState("");
  const [positions, setPositions] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [continuityMonths, setContinuityMonths] = useState("6");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [certError, setCertError] = useState<string | null>(null);
  const [certOk, setCertOk] = useState<string | null>(null);
  const [certBusy, setCertBusy] = useState(false);

  async function addCert(e: React.FormEvent) {
    e.preventDefault();
    setCertBusy(true);
    setCertError(null);
    setCertOk(null);
    try {
      const fd = new FormData();
      fd.set("title", title);
      fd.set("process", process);
      fd.set("certNumber", certNumber);
      fd.set("issuingBody", issuingBody);
      fd.set("positions", positions);
      fd.set("issueDate", issueDate);
      fd.set("expiresAt", expiresAt);
      fd.set("continuityMonths", continuityMonths);
      fd.set("notes", notes);
      if (file) fd.set("file", file);

      const res = await fetch("/api/continuity/certifications", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setCertError(data.error ?? "Could not save the certification. Try again.");
        return;
      }
      setTitle("");
      setProcess("");
      setCertNumber("");
      setIssuingBody("");
      setPositions("");
      setIssueDate("");
      setExpiresAt("");
      setContinuityMonths("6");
      setNotes("");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setCertOk("Certification saved.");
      router.refresh();
    } catch {
      setCertError("Could not reach the server. Check your connection and try again.");
    } finally {
      setCertBusy(false);
    }
  }

  /* ---------- Log a weld ---------- */
  const [performedOn, setPerformedOn] = useState(today);
  const [weldCertId, setWeldCertId] = useState("");
  const [weldProcess, setWeldProcess] = useState("");
  const [weldPosition, setWeldPosition] = useState("");
  const [company, setCompany] = useState("");
  const [project, setProject] = useState("");
  const [wpsNumber, setWpsNumber] = useState("");
  const [filler, setFiller] = useState("");
  const [baseMetal, setBaseMetal] = useState("");
  const [thickness, setThickness] = useState("");
  const [jointType, setJointType] = useState("");
  const [weldNotes, setWeldNotes] = useState("");
  const [weldError, setWeldError] = useState<string | null>(null);
  const [weldOk, setWeldOk] = useState<string | null>(null);
  const [weldBusy, setWeldBusy] = useState(false);

  function pickCertForWeld(certId: number, certProcess: string) {
    setWeldCertId(String(certId));
    setWeldProcess(certProcess);
    setWeldError(null);
    setWeldOk(null);
    document.getElementById("log-weld")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onWeldCertChange(value: string) {
    setWeldCertId(value);
    const picked = certs.find((c) => String(c.cert.id) === value);
    if (picked) setWeldProcess(picked.cert.process);
  }

  async function addWeld(e: React.FormEvent) {
    e.preventDefault();
    setWeldBusy(true);
    setWeldError(null);
    setWeldOk(null);
    try {
      const res = await fetch("/api/continuity/welds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          performedOn,
          certId: weldCertId || null,
          process: weldProcess,
          position: weldPosition,
          company,
          project,
          wpsNumber,
          filler,
          baseMetal,
          thickness,
          jointType,
          notes: weldNotes,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setWeldError(data.error ?? "Could not log the weld. Try again.");
        return;
      }
      setPerformedOn(today);
      setWeldCertId("");
      setWeldProcess("");
      setWeldPosition("");
      setCompany("");
      setProject("");
      setWpsNumber("");
      setFiller("");
      setBaseMetal("");
      setThickness("");
      setJointType("");
      setWeldNotes("");
      setWeldOk("Weld logged. Your continuity status is up to date.");
      router.refresh();
    } catch {
      setWeldError("Could not reach the server. Check your connection and try again.");
    } finally {
      setWeldBusy(false);
    }
  }

  /* ---------- Delete records ---------- */
  const [busyId, setBusyId] = useState<string | null>(null);

  async function removeCert(id: number, name: string) {
    if (
      !window.confirm(
        `Delete "${name}"? Its weld logs stay in your history, but they will no longer count for this certification.`,
      )
    ) {
      return;
    }
    setBusyId(`cert-${id}`);
    try {
      const res = await fetch(`/api/continuity/certifications/${id}`, { method: "DELETE" });
      if (res.ok) router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function removeWeld(id: number) {
    if (!window.confirm("Delete this weld log? Your continuity status will be recalculated.")) return;
    setBusyId(`weld-${id}`);
    try {
      const res = await fetch(`/api/continuity/welds/${id}`, { method: "DELETE" });
      if (res.ok) router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  const currentCount = certs.filter((c) => c.status.state === "valid" && c.status.lastWeldOn).length;
  const dueSoonCount = certs.filter((c) => c.status.state === "due-soon").length;
  const lapsedCount = certs.filter(
    (c) => c.status.state === "lapsed" || c.status.state === "cert-expired",
  ).length;
  const attentionCount = dueSoonCount + lapsedCount;

  return (
    <div>
      <div className="stat-row" style={{ marginTop: 0, marginBottom: 18 }}>
        <div className="stat">
          <b>{certs.length}</b>
          <span>certifications on file</span>
        </div>
        <div className="stat">
          <b>{currentCount}</b>
          <span>current continuity</span>
        </div>
        <div className="stat">
          <b>{attentionCount}</b>
          <span>need attention</span>
        </div>
      </div>

      {attentionCount > 0 && (
        <div className="notice notice-warn" style={{ marginBottom: 18 }}>
          <strong>Action needed.</strong>{" "}
          {dueSoonCount > 0 &&
            `${dueSoonCount} certification${dueSoonCount === 1 ? " is" : "s are"} due within 30 days. `}
          {lapsedCount > 0 &&
            `${lapsedCount} certification${lapsedCount === 1 ? " has" : "s have"} lapsed or expired. `}
          Log a weld with that process before the deadline to keep the certification valid.
        </div>
      )}

      {/* ---------- Share with QA ---------- */}
      <section className="card card-accent" style={{ marginBottom: 26 }}>
        <div className="spread" style={{ marginBottom: 8 }}>
          <h3 style={{ margin: 0 }}>Share with QA</h3>
          <span className={`badge ${shareToken ? "badge-good" : ""}`}>
            {shareToken ? "Link on" : "Link off"}
          </span>
        </div>

        {shareToken ? (
          <>
            <p className="muted small">
              Send this link to the QA department of any company. Anyone with the link can see your
              certifications, continuity status and weld log, and open your certificate files. Make
              a new link or turn it off at any time.
            </p>
            <div className="field" style={{ marginBottom: 10 }}>
              <label htmlFor="share-link">Report link</label>
              <input
                id="share-link"
                className="input mono"
                readOnly
                value={shareLink || `/continuity/report/${shareToken}`}
                onFocus={(e) => e.currentTarget.select()}
              />
            </div>
            <div className="row">
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={copyLink}
                disabled={!shareLink}
              >
                Copy link
              </button>
              <a
                className="btn btn-sm"
                href={`/continuity/report/${shareToken}`}
                target="_blank"
                rel="noreferrer"
              >
                Open report
              </a>
              <a className="btn btn-sm" href={mailtoHref}>
                Email to QA
              </a>
              <a className="btn btn-sm" href={`/api/continuity/report/${shareToken}/csv`}>
                Download CSV
              </a>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => changeShare(true)}
                disabled={shareBusy}
              >
                New link
              </button>
              <button
                type="button"
                className="btn btn-sm btn-bad"
                onClick={turnOffShare}
                disabled={shareBusy}
              >
                Turn off
              </button>
            </div>
            {copied && (
              <p className="small" style={{ color: "var(--good)", margin: "8px 0 0" }}>
                Link copied.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="muted small">
              Make a private link to send your continuity report to a QA department. The report can
              be printed or saved as a PDF, and downloaded as a CSV. You can turn the link off at
              any time.
            </p>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => changeShare(false)}
              disabled={shareBusy}
            >
              {shareBusy ? "Working..." : "Create share link"}
            </button>
          </>
        )}
        {shareError && (
          <div className="notice notice-error" role="alert" style={{ marginTop: 10 }}>
            {shareError}
          </div>
        )}
      </section>

      {/* ---------- Certifications ---------- */}
      <section className="block" style={{ marginTop: 0 }}>
        <h2>Your certifications</h2>
        {certs.length === 0 ? (
          <div className="empty">
            No certifications yet. Add your first one below: name, process and, if you have it, the
            certificate file.
          </div>
        ) : (
          <div className="grid cols-2">
            {certs.map(({ cert, hasFile, status }) => (
              <article key={cert.id} className="card" style={{ display: "flex", flexDirection: "column" }}>
                <div className="spread" style={{ marginBottom: 6 }}>
                  <h3 style={{ margin: 0 }}>{cert.title}</h3>
                  <span className={`badge ${status.badge}`}>{status.label}</span>
                </div>
                <div className="row" style={{ gap: 6, marginBottom: 10 }}>
                  <span className="badge badge-accent">{processLabel(cert.process)}</span>
                  {cert.positions && <span className="badge">{cert.positions}</span>}
                </div>
                <dl className="setting-grid" style={{ margin: "0 0 8px" }}>
                  <div>
                    <dt>Certificate no.</dt>
                    <dd>{cert.cert_number || "—"}</dd>
                  </div>
                  <div>
                    <dt>Issued by</dt>
                    <dd>{cert.issuing_body || "—"}</dd>
                  </div>
                  <div>
                    <dt>Issued</dt>
                    <dd>{formatDate(cert.issue_date)}</dd>
                  </div>
                  <div>
                    <dt>Expires</dt>
                    <dd>{cert.expires_at ? formatDate(cert.expires_at) : "No expiry"}</dd>
                  </div>
                  <div>
                    <dt>Last counted weld</dt>
                    <dd>{formatDate(status.lastWeldOn)}</dd>
                  </div>
                  <div>
                    <dt>Continuity due</dt>
                    <dd>{formatDate(status.deadline)}</dd>
                  </div>
                </dl>
                <p className="muted small" style={{ margin: "0 0 4px" }}>
                  {continuityNote(status)}
                </p>
                <p className="faint small" style={{ margin: "0 0 10px" }}>
                  {status.weldCount} weld{status.weldCount === 1 ? "" : "s"} counted ·{" "}
                  {cert.continuity_months}-month continuity period ·{" "}
                  {hasFile ? `file: ${cert.file_name}` : "no certificate file"}
                </p>
                {cert.notes && (
                  <p className="muted small" style={{ whiteSpace: "pre-wrap", marginBottom: 10 }}>
                    {cert.notes}
                  </p>
                )}
                <div className="row" style={{ marginTop: "auto" }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => pickCertForWeld(cert.id, cert.process)}
                  >
                    Log a weld with this
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-bad"
                    onClick={() => removeCert(cert.id, cert.title)}
                    disabled={busyId === `cert-${cert.id}`}
                  >
                    {busyId === `cert-${cert.id}` ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ---------- Forms ---------- */}
      <div className="grid cols-2" style={{ marginTop: 26, alignItems: "start" }}>
        <form onSubmit={addCert} className="card" noValidate>
          <h3>Add a certification</h3>
          <p className="muted small">
            Add each certification you hold. Upload the certificate file so QA can check it.
          </p>
          {certError && (
            <div className="notice notice-error" role="alert" style={{ marginBottom: 12 }}>
              {certError}
            </div>
          )}
          {certOk && (
            <div className="notice notice-good" role="status" style={{ marginBottom: 12 }}>
              {certOk}
            </div>
          )}

          <div className="field">
            <label htmlFor="cert-title">Certification name</label>
            <input
              id="cert-title"
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="For example: ASME IX SMAW 6G"
              maxLength={120}
              required
            />
          </div>

          <div className="grid cols-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="cert-process">Welding process</label>
              <select
                id="cert-process"
                className="select"
                value={process}
                onChange={(e) => setProcess(e.target.value)}
                required
              >
                <option value="">Pick a process</option>
                {PROCESS_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {PROCESS_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="cert-positions">Position(s) (optional)</label>
              <input
                id="cert-positions"
                className="input"
                value={positions}
                onChange={(e) => setPositions(e.target.value)}
                placeholder="For example: 6G, 6GR"
                maxLength={80}
              />
            </div>
          </div>

          <div className="grid cols-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="cert-number">Certificate number (optional)</label>
              <input
                id="cert-number"
                className="input"
                value={certNumber}
                onChange={(e) => setCertNumber(e.target.value)}
                maxLength={80}
              />
            </div>
            <div className="field">
              <label htmlFor="cert-body">Issued by (optional)</label>
              <input
                id="cert-body"
                className="input"
                value={issuingBody}
                onChange={(e) => setIssuingBody(e.target.value)}
                placeholder="For example: AWS, ASME, school"
                maxLength={120}
              />
            </div>
          </div>

          <div className="grid cols-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="cert-issue">Issue date (optional)</label>
              <input
                id="cert-issue"
                className="input"
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="cert-expiry">Expiry date (optional)</label>
              <input
                id="cert-expiry"
                className="input"
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="cert-months">Continuity period</label>
            <select
              id="cert-months"
              className="select"
              value={continuityMonths}
              onChange={(e) => setContinuityMonths(e.target.value)}
            >
              {MONTH_OPTIONS.map((m) => (
                <option key={m} value={String(m)}>
                  {m} months
                </option>
              ))}
            </select>
            <span className="faint small">
              6 months is the common code rule. Use what your certification or QA requires.
            </span>
          </div>

          <div className="field">
            <label htmlFor="cert-notes">Notes (optional)</label>
            <textarea
              id="cert-notes"
              className="textarea"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Limits, test positions, endorsements or other details."
              maxLength={600}
              style={{ minHeight: 80 }}
            />
          </div>

          <div className="field">
            <label htmlFor="cert-file">Certificate file (optional)</label>
            <input
              id="cert-file"
              ref={fileInputRef}
              className="input"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
            <span className="faint small">PDF, JPG, PNG or WebP. Up to 5 MB.</span>
          </div>

          <button type="submit" className="btn btn-primary" disabled={certBusy}>
            {certBusy ? "Saving..." : "Save certification"}
          </button>
        </form>

        <form id="log-weld" onSubmit={addWeld} className="card" noValidate>
          <h3>Log a weld</h3>
          <p className="muted small">
            Log each weld you make. A weld linked to a certification, or with the same process,
            keeps that certification current.
          </p>
          {weldError && (
            <div className="notice notice-error" role="alert" style={{ marginBottom: 12 }}>
              {weldError}
            </div>
          )}
          {weldOk && (
            <div className="notice notice-good" role="status" style={{ marginBottom: 12 }}>
              {weldOk}
            </div>
          )}

          <div className="field">
            <label htmlFor="weld-date">Date of weld</label>
            <input
              id="weld-date"
              className="input"
              type="date"
              value={performedOn}
              max={today}
              onChange={(e) => setPerformedOn(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="weld-cert">Counts toward certification (optional)</label>
            <select
              id="weld-cert"
              className="select"
              value={weldCertId}
              onChange={(e) => onWeldCertChange(e.target.value)}
            >
              <option value="">No specific certification (match by process)</option>
              {certs.map((c) => (
                <option key={c.cert.id} value={String(c.cert.id)}>
                  {c.cert.title} ({processLabel(c.cert.process)})
                </option>
              ))}
            </select>
          </div>

          <div className="grid cols-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="weld-process">Process</label>
              <select
                id="weld-process"
                className="select"
                value={weldProcess}
                onChange={(e) => setWeldProcess(e.target.value)}
                required
              >
                <option value="">Pick a process</option>
                {PROCESS_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {PROCESS_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="weld-position">Position (optional)</label>
              <input
                id="weld-position"
                className="input"
                value={weldPosition}
                onChange={(e) => setWeldPosition(e.target.value)}
                placeholder="For example: 6G"
                maxLength={80}
              />
            </div>
          </div>

          <div className="grid cols-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="weld-company">Company (optional)</label>
              <input
                id="weld-company"
                className="input"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                maxLength={120}
              />
            </div>
            <div className="field">
              <label htmlFor="weld-project">Project or job (optional)</label>
              <input
                id="weld-project"
                className="input"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                maxLength={150}
              />
            </div>
          </div>

          <div className="grid cols-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="weld-wps">WPS number (optional)</label>
              <input
                id="weld-wps"
                className="input"
                value={wpsNumber}
                onChange={(e) => setWpsNumber(e.target.value)}
                maxLength={80}
              />
            </div>
            <div className="field">
              <label htmlFor="weld-joint">Joint type (optional)</label>
              <input
                id="weld-joint"
                className="input"
                value={jointType}
                onChange={(e) => setJointType(e.target.value)}
                placeholder="For example: butt, fillet"
                maxLength={80}
              />
            </div>
          </div>

          <div className="grid cols-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="weld-filler">Filler metal (optional)</label>
              <input
                id="weld-filler"
                className="input"
                value={filler}
                onChange={(e) => setFiller(e.target.value)}
                placeholder="For example: E7018"
                maxLength={120}
              />
            </div>
            <div className="field">
              <label htmlFor="weld-base">Base metal (optional)</label>
              <input
                id="weld-base"
                className="input"
                value={baseMetal}
                onChange={(e) => setBaseMetal(e.target.value)}
                placeholder="For example: Carbon steel"
                maxLength={120}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="weld-thickness">Thickness (optional)</label>
            <input
              id="weld-thickness"
              className="input"
              value={thickness}
              onChange={(e) => setThickness(e.target.value)}
              placeholder="For example: 10 mm"
              maxLength={60}
            />
          </div>

          <div className="field">
            <label htmlFor="weld-notes">Notes (optional)</label>
            <textarea
              id="weld-notes"
              className="textarea"
              value={weldNotes}
              onChange={(e) => setWeldNotes(e.target.value)}
              placeholder="Other details, for example weld hours or inspection result."
              maxLength={600}
              style={{ minHeight: 80 }}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={weldBusy}>
            {weldBusy ? "Saving..." : "Log weld"}
          </button>
        </form>
      </div>

      {/* ---------- Weld log ---------- */}
      <section className="block">
        <h2>Weld log</h2>
        {welds.length === 0 ? (
          <div className="empty">
            No welds logged yet. Add each weld you make to keep your continuity current.
          </div>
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
                  <th />
                </tr>
              </thead>
              <tbody>
                {welds.map((w) => (
                  <tr key={w.id}>
                    <td style={{ whiteSpace: "nowrap" }}>{formatDate(w.performed_on)}</td>
                    <td>{w.cert_title ?? "—"}</td>
                    <td>
                      {processLabel(w.process)}
                      {w.position ? ` · ${w.position}` : ""}
                    </td>
                    <td>{[w.company, w.project].filter(Boolean).join(" · ") || "—"}</td>
                    <td>{w.wps_number || "—"}</td>
                    <td>{w.filler || "—"}</td>
                    <td>{[w.base_metal, w.thickness].filter(Boolean).join(" · ") || "—"}</td>
                    <td>{w.joint_type || "—"}</td>
                    <td>{w.notes || "—"}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <button
                        type="button"
                        className="btn btn-sm btn-bad"
                        onClick={() => removeWeld(w.id)}
                        disabled={busyId === `weld-${w.id}`}
                      >
                        {busyId === `weld-${w.id}` ? "..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="faint small" style={{ marginTop: 22 }}>
        WeldAtlas helps you track your own records. It does not replace your certification
        documents, your employer records or your QA department. Always follow the code and the
        continuity rule that applies to your certification.
      </p>
    </div>
  );
}
