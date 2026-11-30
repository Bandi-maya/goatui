"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface MinibarChargeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  quantity?: number;
  amount?: number;
  currency?: string;
  onDispute?: () => void;
}

/** Minibar charge row: an item taken from the minibar, how many, the charge and a dispute button. */
export const MinibarChargeRow = React.forwardRef<HTMLDivElement, MinibarChargeRowProps>(function MinibarChargeRow(
  { className, item = "Sparkling water", quantity = 2, amount = 9, currency = "$", onDispute, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="text-xs tabular-nums text-muted-foreground">Quantity {quantity}</p>
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{currency}{amount.toFixed(2)}</p>
      <button type="button" onClick={onDispute} className={cn("shrink-0 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Dispute</button>
    </div>
  );
});
