"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchShelvesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bays filled. */
  filled: number;
  /** Bays on the shelves. */
  bays: number;
}


/** A shelves row. A bay for each bay on the shelves, solid for one filled and an outline for one empty, and a line in words (Shelves 5 of 8 bays filled). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchShelvesRow = React.forwardRef<HTMLDivElement, PharmacyhatchShelvesRowProps>(({ filled, bays, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(bays, 24) }, (_, i) => (<li key={i} className={cn("flex h-8 w-8 items-end justify-center rounded-sm border-2 border-foreground pb-0.5", i < filled ? "bg-foreground" : "bg-card")}><span className={cn("block h-0.5 w-5", i < filled ? "bg-background" : "bg-foreground")} /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Shelves ${filled} of ${bays} bays filled`}</p>
    </div>
  );
});
PharmacyhatchShelvesRow.displayName = "PharmacyhatchShelvesRow";

export { PharmacyhatchShelvesRow };
