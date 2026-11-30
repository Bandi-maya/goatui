"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineCullRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pieces sold. */
  sold: number;
  /** Pieces taken off the stall. */
  culled: number;
}


/** A stall waste row. A bar split into pieces sold and pieces taken off, and a line in words (Sold 18, taken off 2, 10% taken off). The share is the pieces taken off over all pieces, rounded. Counts are props from the stall, nothing is advised. */
const ProducelineCullRow = React.forwardRef<HTMLDivElement, ProducelineCullRowProps>(({ sold, culled, className, ...props }, ref) => {
  const all = sold + culled;
  const pct = all > 0 ? Math.round((culled / all) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-4 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="h-full bg-foreground" style={{ width: `${all ? (sold / all) * 100 : 0}%` }} /><span className="h-full border-l-2 border-dashed border-foreground" style={{ width: `${all ? (culled / all) * 100 : 0}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sold ${sold}, taken off ${culled}, ${pct}% taken off`}</p>
    </div>
  );
});
ProducelineCullRow.displayName = "ProducelineCullRow";

export { ProducelineCullRow };
