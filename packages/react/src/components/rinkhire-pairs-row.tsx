"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhirePairsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pairs out on the ice. */
  out: number;
  /** Pairs in the fleet. */
  fleet: number;
}


/** A pairs out row. Ten boot shaped cells filled in step with the share of the fleet out and a line in words (Out 36 of 60 pairs, 60%). The share is rounded. Counts are props from the counter, nothing is advised. */
const RinkhirePairsRow = React.forwardRef<HTMLDivElement, RinkhirePairsRowProps>(({ out, fleet, className, ...props }, ref) => {
  const pct = fleet > 0 ? Math.min(100, Math.round((out / fleet) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Out ${out} of ${fleet} pairs, ${pct}%`}</p>
    </div>
  );
});
RinkhirePairsRow.displayName = "RinkhirePairsRow";

export { RinkhirePairsRow };
