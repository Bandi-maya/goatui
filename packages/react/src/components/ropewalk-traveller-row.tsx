"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkTravellerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Metres the traveller has run along the walk. */
  position: number;
  /** Metres in the walk. */
  length: number;
}


/** A traveller position row. A track along the walk with a square marker at the traveller and the two ends labelled, and a line in words (Traveller at 48 of 120 m). Metres are props from the yard, display only, nothing is advised. */
const RopewalkTravellerRow = React.forwardRef<HTMLDivElement, RopewalkTravellerRowProps>(({ position, length, className, ...props }, ref) => {
  const pct = length <= 0 ? 0 : Math.min(100, Math.max(0, (position / length) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="relative h-6"><span className="absolute inset-x-0 top-1/2 block h-0.5 bg-foreground" /><span className="absolute left-0 top-1 block h-4 w-0.5 bg-foreground" /><span className="absolute right-0 top-1 block h-4 w-0.5 bg-foreground" /><span className="absolute top-0 block h-6 w-6 -translate-x-1/2 rounded-md border-2 border-foreground bg-foreground" style={{ left: `${pct}%` }} /></div>
        <div className="mt-1 flex justify-between"><span>0 m</span><span>{`${length} m`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Traveller at ${position} of ${length} m`}</p>
    </div>
  );
});
RopewalkTravellerRow.displayName = "RopewalkTravellerRow";

export { RopewalkTravellerRow };
