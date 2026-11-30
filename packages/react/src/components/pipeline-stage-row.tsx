"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export type PipelineStageStatus = "pending" | "running" | "success" | "failed" | "skipped";

export interface PipelineStageRowProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  status?: PipelineStageStatus;
  /** Formatted duration, e.g. "42s". */
  duration?: string;
  detail?: string;
}

const STATUS_LABEL: Record<PipelineStageStatus, string> = {
  pending: "Pending",
  running: "Running",
  success: "Passed",
  failed: "Failed",
  skipped: "Skipped",
};

/** One stage of a build pipeline with status icon and duration. */
export const PipelineStageRow = React.forwardRef<HTMLDivElement, PipelineStageRowProps>(function PipelineStageRow(
  { className, name = "Build", status = "success", duration = "42s", detail, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg px-2 py-1.5", className)} {...props}>
      <span
        aria-label={STATUS_LABEL[status]}
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-full border",
          status === "success" && "border-success/40 bg-success/10 text-success",
          status === "failed" && "border-destructive/40 bg-destructive/10 text-destructive",
          status === "running" && "border-primary/40 bg-primary/10 text-primary",
          status === "pending" && "border-border text-muted-foreground",
          status === "skipped" && "border-border text-muted-foreground"
        )}
      >
        {status === "success" && <TickIcon size={10} />}
        {status === "failed" && (
          <svg viewBox="0 0 24 24" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        )}
        {status === "running" && <span className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none" />}
        {(status === "pending" || status === "skipped") && <span className="size-1.5 rounded-full bg-current opacity-40" />}
      </span>
      <span className={cn("min-w-0 flex-1 truncate text-sm font-medium", status === "skipped" ? "text-muted-foreground" : "text-foreground")}>{name}</span>
      {detail && <span className="shrink-0 text-xs text-muted-foreground">{detail}</span>}
      <span className="shrink-0 tabular-nums text-xs text-muted-foreground">{status === "pending" || status === "skipped" ? "—" : duration}</span>
    </div>
  );
});
