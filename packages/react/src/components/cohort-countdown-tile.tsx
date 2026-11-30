"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CohortCountdownTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Cohort name, for example Spring cohort. */
  cohort: string;
  /** Start date text. */
  starts: string;
  /** Whole days until the start. Zero is today and negative has started. Supplied by the parent. */
  daysLeft: number;
  /** Students enrolled. */
  enrolled: number;
  /** Seats in the cohort. */
  seats: number;
}

/** A cohort start countdown tile. A big day count, a stage in words (Starts today, Started, Final week), a segment bar of seats taken and a line naming seats left or Full. The parent supplies the days. */
const CohortCountdownTile = React.forwardRef<HTMLDivElement, CohortCountdownTileProps>(({ cohort, starts, daysLeft, enrolled, seats, className, ...props }, ref) => {
  const started = daysLeft < 0, today = daysLeft === 0, soon = daysLeft > 0 && daysLeft < 8;
  const left = Math.max(0, seats - enrolled);
  const pct = Math.min(100, Math.round((enrolled / Math.max(1, seats)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", soon || today ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0"><p className="text-sm font-semibold text-foreground">{cohort}</p><p className="text-xs text-muted-foreground">{starts}</p></div>
        {(soon || today || started) && <p role="status" className="shrink-0 rounded-md border-2 border-foreground bg-foreground px-1.5 py-0.5 text-xs font-semibold text-background">{started ? "Started" : today ? "Starts today" : "Final week"}</p>}
      </div>
      {!started && !today && <p className="mt-2 text-4xl font-bold tabular-nums text-foreground">{daysLeft}<span className="ml-1.5 text-sm font-semibold">{daysLeft === 1 ? "day to go" : "days to go"}</span></p>}
      <div role="progressbar" aria-valuemin={0} aria-valuemax={seats} aria-valuenow={Math.min(enrolled, seats)} aria-label="Seats taken" className="mt-3 h-2.5 overflow-hidden rounded-md bg-muted"><div className="h-full rounded-md bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
      <p className="mt-1.5 text-xs font-semibold text-foreground">{enrolled} of {seats} seats taken, {left === 0 ? "Full" : `${left} ${left === 1 ? "seat" : "seats"} left`}</p>
    </div>
  );
});
CohortCountdownTile.displayName = "CohortCountdownTile";

export { CohortCountdownTile };
