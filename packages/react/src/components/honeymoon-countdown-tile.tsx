"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneymoonCountdownTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  destination: string;
  /** Whole days left. Supplied by the parent. 0 is departure day. */
  daysLeft: number;
  /** Departure date text. */
  departs: string;
}

/** A honeymoon countdown tile. A big day count with the words days to go, split into weeks and days, the destination and departure date, and Leaving today or Leaving tomorrow when it is close. The parent supplies the days, the tile keeps no clock. */
const HoneymoonCountdownTile = React.forwardRef<HTMLDivElement, HoneymoonCountdownTileProps>(({ destination, daysLeft, departs, className, ...props }, ref) => {
  const d = Math.max(0, Math.round(daysLeft));
  const w = Math.floor(d / 7);
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 border-foreground bg-card p-4", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Honeymoon</p>
      <p className="mt-0.5 text-sm font-semibold text-foreground">{destination}</p>
      <p role="timer" aria-label={`${d} days to go`} className="mt-3 flex items-baseline gap-2"><span className="text-5xl font-semibold tabular-nums leading-none text-foreground">{d}</span><span className="text-sm font-semibold text-foreground">{d === 1 ? "day to go" : "days to go"}</span></p>
      {d >= 7 && <p className="mt-1 text-xs tabular-nums text-muted-foreground">{w} {w === 1 ? "week" : "weeks"}{d % 7 ? ` and ${d % 7} ${d % 7 === 1 ? "day" : "days"}` : ""}</p>}
      <p className="mt-3 border-t border-border pt-2 text-xs font-semibold text-foreground">{d === 0 ? "Leaving today" : d === 1 ? "Leaving tomorrow" : `Leaving ${departs}`}</p>
    </div>
  );
});
HoneymoonCountdownTile.displayName = "HoneymoonCountdownTile";

export { HoneymoonCountdownTile };
