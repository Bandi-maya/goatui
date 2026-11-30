"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface UploadProgressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name: string;
  /** Percent from 0 to 100. */
  progress: number;
  state: "queued" | "uploading" | "paused" | "done" | "failed";
  /** Detail text such as 12 of 40 MB, or an error reason. */
  detail?: string;
  onPause?: () => void;
  onResume?: () => void;
  onRetry?: () => void;
  onCancel?: () => void;
}

const W = { queued: "Waiting", uploading: "Uploading", paused: "Paused", done: "Uploaded", failed: "Failed" };
const B = "min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A file upload row. Name, a state word with percent, the bar, detail text, and the button for the state: Pause, Resume, Retry or Cancel. Failed rows have a mark and a dashed bar, so the state shows without colour. */
const UploadProgressRow = React.forwardRef<HTMLDivElement, UploadProgressRowProps>(({ name, progress, state, detail, onPause, onResume, onRetry, onCancel, className, ...props }, ref) => {
  const p = Math.max(0, Math.min(100, Math.round(progress)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border bg-card p-3", state === "failed" ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{name}</p><p className="text-xs text-muted-foreground">{state === "failed" && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 font-semibold text-background">!</span>}{W[state]}{state === "uploading" || state === "paused" ? `, ${p}%` : ""}{detail ? `, ${detail}` : ""}</p></div>
        {state === "uploading" && <button type="button" onClick={onPause} aria-label={`Pause ${name}`} className={B}>Pause</button>}
        {state === "paused" && <button type="button" onClick={onResume} aria-label={`Resume ${name}`} className={B}>Resume</button>}
        {state === "failed" && <button type="button" onClick={onRetry} aria-label={`Retry ${name}`} className={cn(B, "bg-foreground text-background")}>Retry</button>}
        {(state === "queued" || state === "uploading" || state === "paused") && onCancel && <button type="button" onClick={onCancel} aria-label={`Cancel ${name}`} className={cn(B, "border-border")}>Cancel</button>}
        {state === "done" && <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}
      </div>
      <div role="progressbar" aria-label={`${name} upload`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={state === "done" ? 100 : p} className={cn("mt-2 h-1.5 overflow-hidden rounded-sm border border-foreground", (state === "failed" || state === "paused") && "border-dashed")}><div className="h-full bg-foreground transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${state === "done" ? 100 : p}%` }} /></div>
    </div>
  );
});
UploadProgressRow.displayName = "UploadProgressRow";

export { UploadProgressRow };
