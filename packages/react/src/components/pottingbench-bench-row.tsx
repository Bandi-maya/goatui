"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchBenchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pots on the bench. */
  pots: number;
  /** Pots the bench lists. */
  listed: number;
}


/** A bench pots row. Ten cells filled in step with the share of listed pots on the bench and a line in words (Bench 14 of 20 pots, 70%). The share is rounded. Counts are props from the bench, nothing is advised. */
const PottingbenchBenchRow = React.forwardRef<HTMLDivElement, PottingbenchBenchRowProps>(({ pots, listed, className, ...props }, ref) => {
  const pct = listed > 0 ? Math.min(100, Math.round((pots / listed) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bench ${pots} of ${listed} pots, ${pct}%`}</p>
    </div>
  );
});
PottingbenchBenchRow.displayName = "PottingbenchBenchRow";

export { PottingbenchBenchRow };
