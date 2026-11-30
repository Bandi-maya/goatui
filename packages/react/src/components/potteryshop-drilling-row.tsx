"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopDrillingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Planters with the drainage hole drilled. */
  drilled: number;
  /** Planters in the batch. */
  planters: number;
}


/** A planter drilling row. A round planter seen from above for each one, with a hole in the middle when drilled and a plain base when not, and a line in words (Drilling 6 of 10 planters drilled). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopDrillingRow = React.forwardRef<HTMLDivElement, PotteryshopDrillingRowProps>(({ drilled, planters, className, ...props }, ref) => {
  const total = Math.min(planters, 24);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-2">{Array.from({ length: total }, (_, i) => (<li key={i} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground bg-foreground"><span className={cn("block h-2.5 w-2.5 rounded-full border-2 border-foreground", i < drilled ? "bg-card" : "bg-foreground")} /></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Drilling ${drilled} of ${planters} ${planters === 1 ? "planter" : "planters"} drilled`}</p>
    </div>
  );
});
PotteryshopDrillingRow.displayName = "PotteryshopDrillingRow";

export { PotteryshopDrillingRow };
