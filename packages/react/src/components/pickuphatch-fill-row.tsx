"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchFillRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Units filled so far. */
  filled: number;
  /** Units on the order. */
  ordered: number;
}


/** A units filled row. A bar filled to the units done against the order and a line in words (Filled 28 of 30 units, 2 to go, or Filled 30 of 30 units). Counts are props from the hatch, nothing is advised. */
const PickuphatchFillRow = React.forwardRef<HTMLDivElement, PickuphatchFillRowProps>(({ filled, ordered, className, ...props }, ref) => {
  const f = Math.min(filled, ordered);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="h-4 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full border-r-2 border-card bg-foreground" style={{ width: `${ordered > 0 ? (f / ordered) * 100 : 0}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{f >= ordered ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{f >= ordered ? `Filled ${ordered} of ${ordered} units` : `Filled ${f} of ${ordered} units, ${ordered - f} to go`}</p>
    </div>
  );
});
PickuphatchFillRow.displayName = "PickuphatchFillRow";

export { PickuphatchFillRow };
