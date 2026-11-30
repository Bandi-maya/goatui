"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopSplitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Freshwater fish in stock. */
  fresh: number;
  /** Marine fish in stock. */
  marine: number;
}


/** A freshwater and marine split row. One bar with a solid part for freshwater and an outline part for marine, both counts under it, and a line in words (Split 18 freshwater, 6 marine). Counts are props from the counter, display only, nothing is advised. */
const AquariumshopSplitRow = React.forwardRef<HTMLDivElement, AquariumshopSplitRowProps>(({ fresh, marine, className, ...props }, ref) => {
  const total = fresh + marine;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="flex h-5 overflow-hidden rounded-md border-2 border-foreground"><span className="block h-full bg-foreground" style={{ width: `${total === 0 ? 0 : (fresh / total) * 100}%` }} /></div>
        <div className="mt-1 flex justify-between"><span>{`${fresh} freshwater`}</span><span>{`${marine} marine`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Split ${fresh} freshwater, ${marine} marine`}</p>
    </div>
  );
});
AquariumshopSplitRow.displayName = "AquariumshopSplitRow";

export { AquariumshopSplitRow };
