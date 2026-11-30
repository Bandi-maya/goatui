"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepRodsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rods joined. */
  joined: number;
  /** Rods in the set. */
  rods: number;
}


/** A rods row. A rod section for each rod in the set, solid for one joined and an outline for one in the rack, and a line in words (Rods 4 of 6 rods joined). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepRodsRow = React.forwardRef<HTMLDivElement, ChimneysweepRodsRowProps>(({ joined, rods, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(rods, 24) }, (_, i) => (<li key={i} className={cn("block h-3 w-9 rounded-sm border-2 border-foreground", i < joined ? "bg-foreground" : "bg-card")} />))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Rods ${joined} of ${rods} rods joined`}</p>
    </div>
  );
});
ChimneysweepRodsRow.displayName = "ChimneysweepRodsRow";

export { ChimneysweepRodsRow };
