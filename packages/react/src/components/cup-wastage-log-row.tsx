"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CupWastageLogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  reason?: string;
  count?: number;
  unitCost?: number;
}

/** Cup wastage log row: a reason drinks were wasted, how many, and what it cost. */
export const CupWastageLogRow = React.forwardRef<HTMLDivElement, CupWastageLogRowProps>(function CupWastageLogRow(
  { className, reason = "Wrong order made, remade for the customer", count = 3, unitCost = 85, ...props }, ref
) {
  const cost = count * unitCost;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{reason}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{count} drinks x {unitCost}</p>
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-destructive">{cost.toLocaleString("en-IN")}</p>
    </div>
  );
});
