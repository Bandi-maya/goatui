"use client";

import * as React from "react";
import { primaryBtn, quietBtn } from "../lib/legal-kit";
import { card } from "../lib/status-kit";
import { cn } from "../lib/utils";

export type ExportState = "idle" | "requested" | "ready";

export interface DataExportCardProps {
  /** Formats the person can choose from. */
  formats?: readonly string[];
  state?: ExportState;
  /** Where the finished export can be downloaded. Shown when ready. */
  downloadHref?: string;
  /** Expiry text for the download link. */
  expires?: string;
  /** Called with the chosen format when a request is made. */
  onRequest?: (format: string) => void;
  className?: string;
}

/** Data export request: choose a format, request it, then wait or download. Request is blocked while one is pending. */
function DataExportCard({ formats = ["JSON", "CSV"], state: stateProp, downloadHref, expires, onRequest, className }: DataExportCardProps) {
  const [inner, setInner] = React.useState<ExportState>("idle");
  const state = stateProp ?? inner;
  const [fmt, setFmt] = React.useState(formats[0]);
  const uid = React.useId();
  return (
    <section aria-label="Export your data" className={cn(card, "w-full max-w-md", className)}>
      <h3 className="text-base font-semibold">Export your data</h3>
      <p className="mt-1 text-sm text-muted-foreground">We will prepare a copy of the data we hold about you.</p>
      <div className="mt-3 flex items-center gap-2"><label htmlFor={uid} className="text-sm">Format</label>
        <select id={uid} value={fmt} disabled={state !== "idle"} onChange={(e) => setFmt(e.target.value)} className="min-h-11 rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{formats.map((f) => <option key={f}>{f}</option>)}</select>
      </div>
      <div className="mt-3">
        {state === "idle" && <button type="button" className={primaryBtn} onClick={() => { if (stateProp === undefined) setInner("requested"); onRequest?.(fmt); }}>Request export</button>}
        {state === "requested" && <p role="status" className="text-sm text-muted-foreground">Request received. We will notify you when it is ready.</p>}
        {state === "ready" && <div role="status" className="flex flex-wrap items-center gap-3"><a href={downloadHref} download className={quietBtn}>Download {fmt}</a>{expires && <span className="text-xs text-muted-foreground">Link expires {expires}</span>}</div>}
      </div>
    </section>
  );
}

export { DataExportCard };
