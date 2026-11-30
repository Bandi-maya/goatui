"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkStrandsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Strands twisted so far in the lay. */
  twisted: number;
  /** Strands planned for the lay. */
  planned: number;
}


/** A strands twisted row. A slanted strand mark for each planned strand, solid when twisted and an outline when not, and a line in words (Strands 6 of 9 twisted). Counts are props from the yard, display only, nothing is advised. */
const RopewalkStrandsRow = React.forwardRef<HTMLDivElement, RopewalkStrandsRowProps>(({ twisted, planned, className, ...props }, ref) => {
  const total = Math.min(planned, 24);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-2 py-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("block h-6 w-2.5 -rotate-12 rounded-full border-2 border-foreground", i < twisted ? "bg-foreground" : "bg-card")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Strands ${twisted} of ${planned} twisted`}</p>
    </div>
  );
});
RopewalkStrandsRow.displayName = "RopewalkStrandsRow";

export { RopewalkStrandsRow };
