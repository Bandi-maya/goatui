"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchScalesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Grams weighed. */
  weighed: number;
  /** Grams aimed for. */
  target: number;
}


/** A scales row. A pan for the amount weighed and a plate for the amount aimed for, drawn to scale on one track, and a line in words (Scales 12 of 15 g weighed). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchScalesRow = React.forwardRef<HTMLDivElement, PharmacyhatchScalesRowProps>(({ weighed, target, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground"><div className="flex items-center gap-2"><span className="w-10">Pan</span><span className="relative block h-4 flex-1 rounded-sm border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${target > 0 ? Math.min(100, (weighed / target) * 100) : 0}%` }} /></span></div><div className="flex items-center gap-2"><span className="w-10">Aim</span><span className="block h-4 flex-1 rounded-sm border-2 border-foreground bg-card" /></div></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Scales ${weighed} of ${target} g weighed`}</p>
    </div>
  );
});
PharmacyhatchScalesRow.displayName = "PharmacyhatchScalesRow";

export { PharmacyhatchScalesRow };
