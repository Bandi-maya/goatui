"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface UpgradeOfferRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  fromCabin?: string;
  toCabin?: string;
  price?: string;
  perk?: string;
  accepted?: boolean;
  onAcceptedChange?: (accepted: boolean) => void;
}

/** Upgrade offer row: move from one cabin to a better one for a price, with an accept toggle. */
export const UpgradeOfferRow = React.forwardRef<HTMLDivElement, UpgradeOfferRowProps>(function UpgradeOfferRow(
  { className, fromCabin = "Economy", toCabin = "Premium economy", price = "$120", perk = "Extra legroom and a meal choice", accepted = false, onAcceptedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(accepted);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{fromCabin} to {toCabin}</p>
        <p className="break-words text-xs text-muted-foreground">{perk}</p>
        <p className="text-xs font-semibold tabular-nums text-foreground">{price}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onAcceptedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary", FOCUS_RING)}>{on ? "Upgrade added" : "Upgrade"}</button>
    </div>
  );
});
