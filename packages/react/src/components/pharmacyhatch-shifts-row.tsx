"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchShiftsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hour blocks covered. */
  covered: number;
  /** Hour blocks in the day. */
  blocks: number;
}


/** A counter cover row. A block for each hour block of the day, solid with a tick for one covered and an outline for one open, and a line in words (Shifts 6 of 8 blocks covered). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchShiftsRow = React.forwardRef<HTMLDivElement, PharmacyhatchShiftsRowProps>(({ covered, blocks, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-0.5">{Array.from({ length: Math.min(blocks, 16) }, (_, i) => (<li key={i} className={cn("flex h-8 flex-1 items-center justify-center rounded-sm border-2 border-foreground", i < covered ? "bg-foreground text-background" : "bg-card")}>{i < covered ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Shifts ${covered} of ${blocks} blocks covered`}</p>
    </div>
  );
});
PharmacyhatchShiftsRow.displayName = "PharmacyhatchShiftsRow";

export { PharmacyhatchShiftsRow };
