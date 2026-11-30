"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireFleetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bikes out on hire. */
  out: number;
  /** Bikes in the fleet. */
  bikes: number;
}


/** A fleet out row. Ten cells filled in step with the share of the fleet out and a line in words (Out 9 of 24 bikes, 38%). The share is rounded. Counts are props from the kiosk, nothing is advised. */
const BikehireFleetRow = React.forwardRef<HTMLDivElement, BikehireFleetRowProps>(({ out, bikes, className, ...props }, ref) => {
  const pct = bikes > 0 ? Math.min(100, Math.round((out / bikes) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Out ${out} of ${bikes} bikes, ${pct}%`}</p>
    </div>
  );
});
BikehireFleetRow.displayName = "BikehireFleetRow";

export { BikehireFleetRow };
