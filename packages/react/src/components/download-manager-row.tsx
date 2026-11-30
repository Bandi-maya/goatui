"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DownloadStatus = "queued" | "downloading" | "paused" | "failed" | "done";
export interface DownloadManagerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  status: DownloadStatus;
  /** Share from 0 to 1. */
  progress?: number;
  /** Size text, such as 48 MB. */
  size?: string;
  /** Speed text, such as 2.1 MB/s. */
  speed?: string;
  error?: string;
  onPause?: () => void;
  onResume?: () => void;
  onCancel?: () => void;
  onRetry?: () => void;
}

const WORD: Record<DownloadStatus, string> = { queued: "Waiting", downloading: "Downloading", paused: "Paused", failed: "Failed", done: "Downloaded" };

/** A row in the download manager. Status is a word with an icon, the bar is solid while running, dashed when paused or failed, and the right buttons change with the status: pause, resume, retry and cancel. */
const DownloadManagerRow = React.forwardRef<HTMLDivElement, DownloadManagerRowProps>(({ title, status, progress = 0, size, speed, error, onPause, onResume, onCancel, onRetry, className, ...props }, ref) => {
  const pct = status === "done" ? 100 : Math.round(progress * 100), btn = cn("min-h-10 rounded-md border border-border px-3 text-sm text-foreground active:scale-[0.96]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background");
  return (
    <div ref={ref} className={cn("rounded-md bg-card p-3", status === "failed" ? "border-2 border-foreground" : "border border-border", className)} {...props}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{title}</p>
          <p className="text-xs tabular-nums text-muted-foreground"><span className="font-medium text-foreground">{WORD[status]}</span>{status !== "queued" && status !== "failed" ? `, ${pct}%` : ""}{size ? `, ${size}` : ""}{status === "downloading" && speed ? `, ${speed}` : ""}{status === "failed" && error ? `. ${error}` : ""}</p></div>
        {status === "downloading" && <button type="button" className={btn} onClick={onPause} aria-label={`Pause ${title}`}>Pause</button>}
        {status === "paused" && <button type="button" className={btn} onClick={onResume} aria-label={`Resume ${title}`}>Resume</button>}
        {status === "failed" && <button type="button" className={btn} onClick={onRetry} aria-label={`Retry ${title}`}>Retry</button>}
        {status !== "done" && onCancel && <button type="button" className={btn} onClick={onCancel} aria-label={`Cancel ${title}`}>Cancel</button>}
      </div>
      <div role="progressbar" aria-label={`${title} download`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className={cn("mt-2 h-1.5 overflow-hidden rounded-md bg-muted", (status === "paused" || status === "failed") && "border border-dashed border-foreground bg-transparent")}><div className="h-full bg-foreground" style={{ width: `${pct}%` }} /></div>
    </div>
  );
});
DownloadManagerRow.displayName = "DownloadManagerRow";

export { DownloadManagerRow };
