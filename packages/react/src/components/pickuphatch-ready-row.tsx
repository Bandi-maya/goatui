"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchReadyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Orders ready on the shelf. */
  ready: number;
  /** Orders on the day sheet. */
  orders: number;
}


/** A ready orders row. Ten cells filled in step with the share of orders ready and a line in words (Ready 14 of 20 orders, 70%). The share is rounded. Counts are props from the hatch, nothing is advised. */
const PickuphatchReadyRow = React.forwardRef<HTMLDivElement, PickuphatchReadyRowProps>(({ ready, orders, className, ...props }, ref) => {
  const pct = orders > 0 ? Math.min(100, Math.round((ready / orders) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Ready ${ready} of ${orders} orders, ${pct}%`}</p>
    </div>
  );
});
PickuphatchReadyRow.displayName = "PickuphatchReadyRow";

export { PickuphatchReadyRow };
