"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type VideoUploadState = "uploading" | "processing" | "done" | "failed";

export interface VideoUploadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** File name. */
  file: string;
  /** File size in megabytes. */
  sizeMb: number;
  /** Percent uploaded, 0 to 100. */
  percent: number;
  /** Upload state. */
  state: VideoUploadState;
  /** Called when Retry upload is pressed on a failed upload. */
  onRetry?: () => void;
}

/** A video upload progress row. File name and size, a bar with the percent written out, a state in words (Uploading, Processing, Ready, Failed) with a mark, and a Retry upload button on failure. */
const VideoUploadRow = React.forwardRef<HTMLDivElement, VideoUploadRowProps>(({ file, sizeMb, percent, state, onRetry, className, ...props }, ref) => {
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  const word = state === "uploading" ? `Uploading, ${p}% of ${sizeMb} MB` : state === "processing" ? "Processing video" : state === "done" ? "Ready to use" : `Failed at ${p}%`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", state === "failed" ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-[9rem] flex-1">
        <p className="break-all text-sm font-semibold text-foreground">{file}</p>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} aria-label={`${file} upload`} className="mt-1.5 h-2.5 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md bg-foreground transition-[width] duration-200 ease-out", state === "processing" && "opacity-60", state === "failed" && "opacity-40")} style={{ width: `${state === "done" || state === "processing" ? 100 : p}%` }} /></div>
        <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "done" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{state === "failed" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{word}</p>
      </div>
      {state === "failed" && <button type="button" onClick={onRetry} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Retry upload</button>}
    </div>
  );
});
VideoUploadRow.displayName = "VideoUploadRow";

export { VideoUploadRow };
