"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingChairsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Chairs set out. */
  set: number;
  /** Chairs the booking asks for. */
  needed: number;
}


/** A chairs set row. Ten seat shaped cells with a back rail, filled in step with the share of chairs set and a line in words (Set 60 of 80 chairs, 75%). The share is rounded. Counts are props from the desk, nothing is advised. */
const HallbookingChairsRow = React.forwardRef<HTMLDivElement, HallbookingChairsRowProps>(({ set, needed, className, ...props }, ref) => {
  const pct = needed > 0 ? Math.min(100, Math.round((set / needed) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < n ? "border-t-8 bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Set ${set} of ${needed} chairs, ${pct}%`}</p>
    </div>
  );
});
HallbookingChairsRow.displayName = "HallbookingChairsRow";

export { HallbookingChairsRow };
