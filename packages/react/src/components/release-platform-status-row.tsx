"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type PlatformStatus = "live" | "processing" | "failed";

export interface ReleasePlatformStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  platform?: string;
  status?: PlatformStatus;
  detail?: string;
  onRetry?: () => void;
}

const META: Record<PlatformStatus, { label: string; tone: string }> = {
  live: { label: "Live", tone: "bg-success/10 text-success" },
  processing: { label: "Processing", tone: "bg-warning/10 text-warning" },
  failed: { label: "Failed", tone: "bg-destructive/10 text-destructive" },
};

/** Release platform status row: whether an episode is live on one directory, with retry on failure. */
export const ReleasePlatformStatusRow = React.forwardRef<HTMLDivElement, ReleasePlatformStatusRowProps>(function ReleasePlatformStatusRow(
  { className, platform = "Apple Podcasts", status = "live", detail = "Live since 6:04 AM", onRetry, ...props }, ref
) {
  const m = META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{platform}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", m.tone)}>{m.label}</span>
      {status === "failed" && (
        <button type="button" onClick={onRetry} className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}>Retry</button>
      )}
    </div>
  );
});
