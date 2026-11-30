"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseBrineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours in the brine so far. */
  soaked: number;
  /** Hours set for the brine. */
  set: number;
}


/** A brine row. A tub with a level that rises with the hours soaked, the hours as a fraction beside it, and a line in words (Brine 6 of 12 hours). Hours are props from the shed, display only, nothing is advised. */
const SmokehouseBrineRow = React.forwardRef<HTMLDivElement, SmokehouseBrineRowProps>(({ soaked, set, className, ...props }, ref) => {
  const share = set > 0 ? Math.min(1, soaked / set) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-3 text-foreground"><span className="relative block h-12 w-16 overflow-hidden rounded-b-md border-2 border-t-0 border-foreground bg-card"><span className="absolute inset-x-0 bottom-0 block bg-foreground" style={{ height: `${share * 100}%` }} /></span><span className="text-lg font-bold tabular-nums">{soaked}<span className="text-xs"> / {set} h</span></span></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Brine ${soaked} of ${set} ${set === 1 ? "hour" : "hours"}`}</p>
    </div>
  );
});
SmokehouseBrineRow.displayName = "SmokehouseBrineRow";

export { SmokehouseBrineRow };
