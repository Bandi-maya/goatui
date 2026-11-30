"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankGrowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Length now in centimetres. */
  lengthCm: number;
  /** Adult length the desk lists in centimetres. */
  adultCm: number;
}


/** A fish size row. A bar for the adult length with the length now filled and a line in words (4 cm of 10 cm adult length, 40%). The share is the length now over the adult length, rounded. Sizes are props from the desk, nothing is advised. */
const FishtankGrowRow = React.forwardRef<HTMLDivElement, FishtankGrowRowProps>(({ lengthCm, adultCm, className, ...props }, ref) => {
  const pct = adultCm > 0 ? Math.round((lengthCm / adultCm) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="h-3 w-full rounded-md border-2 border-dashed border-foreground bg-card"><span className="block h-full rounded-md bg-foreground" style={{ width: `${Math.min(100, pct)}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${lengthCm} cm of ${adultCm} cm adult length, ${pct}%`}</p>
    </div>
  );
});
FishtankGrowRow.displayName = "FishtankGrowRow";

export { FishtankGrowRow };
