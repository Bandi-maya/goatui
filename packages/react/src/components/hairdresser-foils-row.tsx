"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserFoilsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Foils placed so far. */
  placed: number;
  /** Foils planned for the job. */
  planned: number;
}


/** A colour foils row. A narrow foil for each one planned, solid when placed and an outline when not, and a line in words (Foils 14 of 20 placed). Counts are props from the desk, nothing is advised. */
const HairdresserFoilsRow = React.forwardRef<HTMLDivElement, HairdresserFoilsRowProps>(({ placed, planned, className, ...props }, ref) => {
  const n = Math.min(placed, planned);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(planned, 40) }, (_, i) => (<span key={i} className={cn("h-7 w-2.5 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{planned > 0 && n >= planned ? `Foils all ${planned} placed` : `Foils ${n} of ${planned} placed`}</p>
    </div>
  );
});
HairdresserFoilsRow.displayName = "HairdresserFoilsRow";

export { HairdresserFoilsRow };
