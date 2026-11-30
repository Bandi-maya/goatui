"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightPotsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Grease pots filled. */
  filled: number;
  /** Grease pots on the shelf. */
  pots: number;
}


/** A grease pots row. A pot for each pot on the shelf, solid for one filled and an outline for an empty one, and a line in words (Pots 4 of 6 filled). Counts are props from the shop, display only, nothing is advised. */
const WheelwrightPotsRow = React.forwardRef<HTMLDivElement, WheelwrightPotsRowProps>(({ filled, pots, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2">{Array.from({ length: Math.min(pots, 12) }, (_, i) => (<li key={i} className="flex flex-col items-center"><span className="block h-1 w-7 rounded-sm bg-foreground" /><span className={cn("block h-7 w-8 rounded-b-md border-2 border-foreground", i < filled ? "bg-foreground" : "bg-card")} /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pots ${filled} of ${pots} filled`}</p>
    </div>
  );
});
WheelwrightPotsRow.displayName = "WheelwrightPotsRow";

export { WheelwrightPotsRow };
