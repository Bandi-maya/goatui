"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepSacksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sacks full. */
  full: number;
  /** Sacks in the van. */
  sacks: number;
}


/** A soot sacks row. A sack for each sack in the van, solid for one full and an outline for one empty, and a line in words (Sacks 3 of 5 sacks full). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepSacksRow = React.forwardRef<HTMLDivElement, ChimneysweepSacksRowProps>(({ full, sacks, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(sacks, 24) }, (_, i) => (<li key={i} className={cn("block h-9 w-7 rounded-b-md rounded-t-sm border-2 border-foreground", i < full ? "bg-foreground" : "bg-card")} />))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sacks ${full} of ${sacks} sacks full`}</p>
    </div>
  );
});
ChimneysweepSacksRow.displayName = "ChimneysweepSacksRow";

export { ChimneysweepSacksRow };
