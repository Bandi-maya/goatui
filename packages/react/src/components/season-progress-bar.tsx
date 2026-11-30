"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeasonProgressBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  league?: string;
  matchday?: number;
  totalMatchdays?: number;
  nextFixture?: string;
}

/** Season progress bar: matchdays played out of the full season with next fixture. */
export const SeasonProgressBar = React.forwardRef<HTMLDivElement, SeasonProgressBarProps>(function SeasonProgressBar(
  { className, league = "Meridian Premier League", matchday = 28, totalMatchdays = 38, nextFixture = "Northgate FC vs Harbor United · Sat 17:30", ...props }, ref
) {
  const pct = totalMatchdays > 0 ? Math.round((matchday / totalMatchdays) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-xs font-medium text-foreground">{league}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          Matchday {matchday} of {totalMatchdays}
        </p>
      </div>
      <div
        className="mt-1.5 h-2 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={matchday}
        aria-valuemin={0}
        aria-valuemax={totalMatchdays}
        aria-label={`${league} season: matchday ${matchday} of ${totalMatchdays}`}
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 break-words text-xs text-muted-foreground">
        <span className="tabular-nums font-medium text-foreground">{pct}%</span> of the season played · Next: {nextFixture}
      </p>
    </div>
  );
});
