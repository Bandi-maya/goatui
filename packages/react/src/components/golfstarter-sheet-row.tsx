"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterSheetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tee sheet slots taken. */
  taken: number;
  /** Tee sheet slots in the day. */
  slots: number;
}


/** A tee sheet row. Ten tall ticks filled in step with the share of slots taken and a line in words (Sheet 42 of 56 slots taken, 75%). The share is rounded. Counts are props from the hut, nothing is advised. */
const GolfstarterSheetRow = React.forwardRef<HTMLDivElement, GolfstarterSheetRowProps>(({ taken, slots, className, ...props }, ref) => {
  const pct = slots > 0 ? Math.min(100, Math.round((taken / slots) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-7 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sheet ${taken} of ${slots} slots taken, ${pct}%`}</p>
    </div>
  );
});
GolfstarterSheetRow.displayName = "GolfstarterSheetRow";

export { GolfstarterSheetRow };
