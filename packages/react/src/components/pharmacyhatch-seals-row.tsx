"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchSealsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Seals used. */
  used: number;
  /** Seals on the roll. */
  roll: number;
}


/** A tamper seals row. A round seal for each seal on the roll, solid with a tick for one used and an outline for one left, and a line in words (Seals 14 of 50 used). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchSealsRow = React.forwardRef<HTMLDivElement, PharmacyhatchSealsRowProps>(({ used, roll, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(roll, 30) }, (_, i) => (<li key={i} className={cn("flex h-5 w-5 items-center justify-center rounded-full border-2 border-foreground", i < used ? "bg-foreground text-background" : "bg-card")}>{i < used ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Seals ${used} of ${roll} used`}</p>
    </div>
  );
});
PharmacyhatchSealsRow.displayName = "PharmacyhatchSealsRow";

export { PharmacyhatchSealsRow };
