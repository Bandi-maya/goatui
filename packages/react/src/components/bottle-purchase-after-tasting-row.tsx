"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BottlePurchaseAfterTastingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  bottle?: string;
  detail?: string;
  price?: string;
  added?: boolean;
  onAddedChange?: (added: boolean) => void;
}

/** Bottle purchase after tasting row: a bottle from the tasting offered to take home, with price and an add toggle. */
export const BottlePurchaseAfterTastingRow = React.forwardRef<HTMLDivElement, BottlePurchaseAfterTastingRowProps>(function BottlePurchaseAfterTastingRow(
  { className, bottle = "Estate Syrah 2021, one bottle", detail = "Collect at the till after the event", price = "$34", added = false, onAddedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(added);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{bottle} <span className="text-xs font-normal tabular-nums text-muted-foreground">{price}</span></p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onAddedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Added" : "Add"}</button>
    </div>
  );
});
