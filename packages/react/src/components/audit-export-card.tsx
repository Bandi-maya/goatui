"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgDownload } from "./org-extras-shared";

export interface AuditExportCardProps {
  /** Ranges offered for export. */
  ranges?: { id: string; label: string }[];
  formats?: string[];
  status?: "idle" | "processing" | "ready";
  onRequest?: (range: string) => void;
  onDownload?: () => void;
  className?: string;
}

const DEFAULT_RANGES = [
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
  { id: "90d", label: "Last 90 days" },
];

const AuditExportCard = React.forwardRef<HTMLDivElement, AuditExportCardProps>(
  (
    { ranges = DEFAULT_RANGES, formats = ["CSV", "JSON"], status = "idle", onRequest, onDownload, className },
    ref,
  ) => {
    const [range, setRange] = React.useState(ranges[0]?.id ?? "30d");

    return (
      <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4", className)}>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Audit log export</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Signed export of every admin action. Formats: {formats.join(", ")}.</p>
          </div>
          <span
            data-testid="audit-status"
            data-status={status}
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
              status === "ready" ? "bg-primary/10 text-primary" : status === "processing" ? "bg-muted text-muted-foreground" : "bg-muted text-muted-foreground",
            )}
          >
            {status === "ready" ? "Ready" : status === "processing" ? "Preparing..." : "No export yet"}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            aria-label="Export range"
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="rounded-md border border-input bg-background px-2 py-1.5 text-xs text-foreground"
          >
            {ranges.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
          {status === "ready" && onDownload ? (
            <button
              type="button"
              onClick={onDownload}
              className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
            >
              <OgDownload width={11} height={11} /> Download
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onRequest?.(range)}
              disabled={status === "processing"}
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
            >
              Request export
            </button>
          )}
        </div>
      </div>
    );
  },
);
AuditExportCard.displayName = "AuditExportCard";
export { AuditExportCard };
