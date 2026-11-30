"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymJuniorsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Junior session places taken. */
  taken: number;
  /** Junior session places in all. */
  places: number;
}


/** A junior session places row. A cell for each place, solid when taken and an outline when free, and a line in words (Juniors 8 of 10 places taken, or full). Counts are props from the desk, display only, nothing is advised. */
const BouldergymJuniorsRow = React.forwardRef<HTMLDivElement, BouldergymJuniorsRowProps>(({ taken, places, className, ...props }, ref) => {
  const total = Math.min(places, 30);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-6 w-6 rounded-md border-2 border-foreground", i < taken ? "bg-foreground" : "bg-card")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{taken >= places ? `Juniors ${taken} of ${places} places taken, full` : `Juniors ${taken} of ${places} places taken`}</p>
    </div>
  );
});
BouldergymJuniorsRow.displayName = "BouldergymJuniorsRow";

export { BouldergymJuniorsRow };
