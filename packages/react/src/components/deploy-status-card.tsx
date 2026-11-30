"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type DeployStatus = "building" | "live" | "failed" | "rolled-back";

export interface DeployStatusCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  environment?: string;
  status?: DeployStatus;
  /** Short commit hash. */
  commit?: string;
  /** e.g. "2m ago". */
  timeAgo?: string;
  /** Deployed URL, shown when live. */
  url?: string;
  onRollback?: () => void;
}

const TONE: Record<DeployStatus, { dot: string; label: string; cls: string }> = {
  building: { dot: "bg-warning", label: "Building", cls: "text-warning" },
  live: { dot: "bg-success", label: "Live", cls: "text-success" },
  failed: { dot: "bg-destructive", label: "Failed", cls: "text-destructive" },
  "rolled-back": { dot: "bg-muted-foreground", label: "Rolled back", cls: "text-muted-foreground" },
};

/** Deploy status card for one environment with a rollback action. */
export const DeployStatusCard = React.forwardRef<HTMLDivElement, DeployStatusCardProps>(function DeployStatusCard(
  { className, environment = "Production", status = "live", commit = "a1b2c3d", timeAgo = "2m ago", url, onRollback, ...props }, ref
) {
  const t = TONE[status];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">{environment}</p>
        <span className={cn("flex items-center gap-1.5 text-xs font-medium", t.cls)}>
          <span className={cn("size-1.5 rounded-full", t.dot, status === "building" && "animate-pulse motion-reduce:animate-none")} />
          {t.label}
        </span>
      </div>
      <p className="mt-1.5 font-mono text-xs text-muted-foreground">
        {commit} · {timeAgo}
      </p>
      {url && status === "live" && (
        <a href={url} className={cn("mt-1 block truncate font-mono text-xs text-primary", FOCUS_RING)}>
          {url}
        </a>
      )}
      {onRollback && (status === "live" || status === "failed") && (
        <button type="button" onClick={onRollback} className={cn("mt-3 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted", FOCUS_RING)}>
          Roll back
        </button>
      )}
    </div>
  );
});
