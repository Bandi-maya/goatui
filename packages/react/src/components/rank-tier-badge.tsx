"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RankTierBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  tier?: string;
  division?: string;
  lp?: number;
  nextTier?: string;
}

/** Rank tier badge with progress to the next tier. */
export const RankTierBadge = React.forwardRef<HTMLDivElement, RankTierBadgeProps>(function RankTierBadge(
  { className, tier = "Gold", division = "II", lp = 64, nextTier = "Gold I", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full max-w-[200px] items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" aria-hidden="true">
        <path d="M12 1l8 3v6c0 5-3.5 9.5-8 12-4.5-2.5-8-7-8-12V4l8-3z" className="fill-warning/20 stroke-warning" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 6l1.5 3 3.3.5-2.4 2.3.6 3.2-3-1.6-3 1.6.6-3.2L7.2 9.5l3.3-.5L12 6z" className="fill-warning" />
      </svg>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{tier} {division}</p>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={lp} aria-label={`${lp} LP toward ${nextTier}`} className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-warning transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${Math.min(100, lp)}%` }} />
        </div>
        <p className="mt-0.5 break-words text-[10px] tabular-nums text-muted-foreground">{lp} LP &middot; {100 - lp} to {nextTier}</p>
      </div>
    </div>
  );
});
