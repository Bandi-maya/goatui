"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintNailsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Nail trims done. */
  done: number;
  /** Nail trims booked. */
  booked: number;
}


/** A nail trims row. A ring that fills round with the share done and the count in its middle, and a line in words (Nails 4 of 9 trims done). Counts are props from the desk, display only, nothing is advised. */
const PawprintNailsRow = React.forwardRef<HTMLDivElement, PawprintNailsRowProps>(({ done, booked, className, ...props }, ref) => {
  const share = booked > 0 ? Math.min(1, done / booked) : 0;
  const c = 2 * Math.PI * 15;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-3 text-foreground"><svg viewBox="0 0 40 40" className="h-14 w-14 shrink-0 -rotate-90" fill="none" stroke="currentColor" strokeWidth="5"><circle cx="20" cy="20" r="15" className="opacity-25" /><circle cx="20" cy="20" r="15" strokeDasharray={`${share * c} ${c}`} /></svg><span className="text-lg font-bold tabular-nums">{done}<span className="text-xs"> / {booked}</span></span></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Nails ${done} of ${booked} ${booked === 1 ? "trim" : "trims"} done`}</p>
    </div>
  );
});
PawprintNailsRow.displayName = "PawprintNailsRow";

export { PawprintNailsRow };
