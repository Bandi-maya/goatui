"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DonorMilestoneTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Donations made. */
  donations: number;
  /** Donations needed for the next badge. */
  nextAt: number;
  /** Name of the next badge, for example Silver donor. */
  nextBadge: string;
}

/** A donor milestone badge tile. The donation count in large type, a bar toward the next badge, the next badge named with donations to go in words, and a success frame with the words Milestone reached when the count meets the target. */
const DonorMilestoneTile = React.forwardRef<HTMLDivElement, DonorMilestoneTileProps>(({ donations, nextAt, nextBadge, className, ...props }, ref) => {
  const reached = donations >= nextAt, left = nextAt - donations;
  const pct = Math.min(100, Math.round((donations / Math.max(1, nextAt)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", reached ? "border-success" : "border-primary", className)} {...props}>
      <p className="text-xs text-muted-foreground">Your donations</p>
      <p className="text-4xl font-bold tabular-nums text-foreground">{donations}</p>
      <div role="progressbar" aria-label={`Progress to ${nextBadge}`} aria-valuemin={0} aria-valuemax={nextAt} aria-valuenow={Math.min(donations, nextAt)} className="mt-2 h-2.5 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", reached ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-1.5 text-sm font-semibold text-foreground">{reached ? `Milestone reached: ${nextBadge}` : `${left} more ${left === 1 ? "donation" : "donations"} to ${nextBadge}`}</p>
    </div>
  );
});
DonorMilestoneTile.displayName = "DonorMilestoneTile";

export { DonorMilestoneTile };
