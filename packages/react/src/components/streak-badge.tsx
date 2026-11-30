"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StreakBadgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  count: number;
  /** True when today's goal is done. False shows the streak as at risk. */
  doneToday?: boolean;
  best?: number;
  unit?: string;
}

/** A streak counter with a flame. Dims when today is not done yet. */
const StreakBadge = React.forwardRef<HTMLDivElement, StreakBadgeProps>(({ count, doneToday = true, best, unit = "day", className, ...props }, ref) => (
  <div ref={ref} role="status" aria-label={`${count} ${unit} streak${doneToday ? "" : ", not done today"}`} className={cn("inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-card-foreground shadow-md", className)} {...props}>
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-8", doneToday ? "fill-warning stroke-warning" : "fill-muted stroke-muted-foreground")} strokeWidth="1.5" strokeLinejoin="round">
      <path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" />
    </svg>
    <div>
      <div className="text-2xl font-bold leading-none tabular-nums">{count}<span className="ml-1 text-sm font-medium text-muted-foreground">{unit}{count === 1 ? "" : "s"}</span></div>
      <div className="mt-1 text-xs text-muted-foreground">{doneToday ? "Done today" : "Do it today to keep it"}{best !== undefined ? ` · best ${best}` : ""}</div>
    </div>
  </div>
));
StreakBadge.displayName = "StreakBadge";

export { StreakBadge };
