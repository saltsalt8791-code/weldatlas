"use client";

export default function ReportActions({ csvHref }: { csvHref: string }) {
  return (
    <div className="row no-print">
      <button type="button" className="btn btn-sm btn-primary" onClick={() => window.print()}>
        Print / Save as PDF
      </button>
      <a className="btn btn-sm" href={csvHref}>
        Download CSV
      </a>
    </div>
  );
}
