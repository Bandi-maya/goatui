"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline } from "../lib/stat-shared";

export interface SprintBurndownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Remaining points per day, first to latest. */
  remaining?: number[];
  /** Ideal remaining per day (same length). */
  ideal?: number[];
  /** Sprint label, e.g. "Sprint 24". */
  sprint?: string;
  /** Preformatted day range, e.g. "1-12 Dec". */
  range?: string;
}

const DEMO_REMAINING = [40, 36, 33, 30, 28, 22, 20, 14, 12, 6];
const DEMO_IDEAL = [40, 36, 32, 28, 24, 20, 16, 12, 8, 4];

/** Sprint burndown mini chart: actual vs ideal remaining points. */
export const SprintBurndown = React.forwardRef<HTMLDivElement, SprintBurndownProps>(function SprintBurndown(
  { className, remaining = DEMO_REMAINING, ideal = DEMO_IDEAL, sprint = "Sprint 24", range = "1-12 Dec", ...props }, ref
) {
  const latest = remaining[remaining.length - 1] ?? 0;
  const idealLatest = ideal[ideal.length - 1] ?? 0;
  const ahead = latest <= idealLatest;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{sprint}</p>
        <p className="text-xs text-muted-foreground">{range}</p>
      </div>
      <div role="img" aria-label={`Burndown: ${latest} points remaining, ${ahead ? "on or ahead of" : "behind"} the ideal line`} className="mt-2">
        <Sparkline data={remaining.map((value) => ({ value }))} />
      </div>
      <p className="mt-2 text-xs tabular-nums text-muted-foreground">
        <span className={cn("font-medium", ahead ? "text-success" : "text-warning")}>{latest} pts left</span> · ideal {idealLatest}
      </p>
    </div>
  );
});
