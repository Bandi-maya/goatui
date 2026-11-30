"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TipPoolShareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  staff?: string;
  hours?: number;
  totalHours?: number;
  pool?: number;
}

/** Tip pool share row: a staff member's share of the tip pool, split by hours worked. */
export const TipPoolShareRow = React.forwardRef<HTMLDivElement, TipPoolShareRowProps>(function TipPoolShareRow(
  { className, staff = "Neha Reddy", hours = 6, totalHours = 24, pool = 3200, ...props }, ref
) {
  const share = totalHours > 0 ? Math.round((hours / totalHours) * pool) : 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{staff}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{hours} of {totalHours} hours</p>
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{share.toLocaleString("en-IN")}</p>
    </div>
  );
});
