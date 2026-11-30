"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterCartsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Buggies out on the course. */
  out: number;
  /** Buggies in the fleet. */
  fleet: number;
}


/** A buggies out row. Ten wheel shaped cells filled in step with the share of buggies out and a line in words (Carts 15 of 24 out, 63%). The share is rounded. Counts are props from the hut, nothing is advised. */
const GolfstarterCartsRow = React.forwardRef<HTMLDivElement, GolfstarterCartsRowProps>(({ out, fleet, className, ...props }, ref) => {
  const pct = fleet > 0 ? Math.min(100, Math.round((out / fleet) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-6 w-6 rounded-full border-2 border-foreground", i < n ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Carts ${out} of ${fleet} out, ${pct}%`}</p>
    </div>
  );
});
GolfstarterCartsRow.displayName = "GolfstarterCartsRow";

export { GolfstarterCartsRow };
