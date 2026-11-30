"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EpicProgressCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  done?: number;
  total?: number;
  targetDate?: string;
  /** Breakdown of child issues by state. */
  breakdown?: { inProgress?: number; blocked?: number };
}

/** Epic progress card: bar, done/total, target date and child-state breakdown. */
export const EpicProgressCard = React.forwardRef<HTMLDivElement, EpicProgressCardProps>(function EpicProgressCard(
  { className, title = "Guest checkout", done = 18, total = 24, targetDate = "Mar 14", breakdown = { inProgress: 4, blocked: 2 }, ...props }, ref
) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{title}</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">Target {targetDate}</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-label={`${title}: ${pct}% complete`}
        className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span className="tabular-nums">{done}/{total} done · {pct}%</span>
        {typeof breakdown.inProgress === "number" && (
          <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-primary" />{breakdown.inProgress} in progress</span>
        )}
        {typeof breakdown.blocked === "number" && (
          <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-destructive" />{breakdown.blocked} blocked</span>
        )}
      </div>
    </div>
  );
});
