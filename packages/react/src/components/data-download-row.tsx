"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvDownload } from "./privacy-shared";

export interface DataDownloadRowProps {
  status?: "not-requested" | "processing" | "ready" | "expired";
  requestedAt?: string;
  /** Time left to download when ready. */
  expiresIn?: string;
  onRequest?: () => void;
  onDownload?: () => void;
  className?: string;
}

const STATUS_TEXT: Record<string, string> = {
  "not-requested": "No export requested",
  processing: "Preparing your data...",
  ready: "Ready to download",
  expired: "Export expired",
};

const DataDownloadRow = React.forwardRef<HTMLDivElement, DataDownloadRowProps>(
  (
    { status = "ready", requestedAt = "Today, 10:02 IST", expiresIn = "6 days", onRequest, onDownload, className },
    ref,
  ) => (
    <div ref={ref} className={cn("flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3", className)}>
      <span className={cn("shrink-0", status === "ready" ? "text-primary" : "text-muted-foreground")}><PvDownload /></span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">Your data export</p>
        <p className="text-[11px] text-muted-foreground" data-testid="download-status" data-status={status}>
          {STATUS_TEXT[status]}
          {status === "ready" ? ` - requested ${requestedAt}, expires in ${expiresIn}` : ""}
        </p>
      </div>
      {status === "ready" && onDownload ? (
        <button
          type="button"
          onClick={onDownload}
          className="shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
        >
          Download
        </button>
      ) : null}
      {status === "not-requested" && onRequest ? (
        <button
          type="button"
          onClick={onRequest}
          className="shrink-0 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent"
        >
          Request export
        </button>
      ) : null}
      {status === "expired" && onRequest ? (
        <button
          type="button"
          onClick={onRequest}
          className="shrink-0 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent"
        >
          Request again
        </button>
      ) : null}
    </div>
  ),
);
DataDownloadRow.displayName = "DataDownloadRow";
export { DataDownloadRow };
