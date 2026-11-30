"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TierStandOptionRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title" | "onSelect"> {
  tiers?: number;
  stand?: string;
  price?: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Tier and stand option row: how many tiers and which stand the cake sits on, with the price. */
export const TierStandOptionRow = React.forwardRef<HTMLButtonElement, TierStandOptionRowProps>(function TierStandOptionRow(
  { className, tiers = 2, stand = "White marble stand, hired for the day", price = "+$25", selected = false, onSelectedChange, onClick, ...props }, ref
) {
  const [on, setOn] = React.useState(selected);
  return (
    <button ref={ref} type="button" aria-pressed={on} onClick={(e) => { setOn(!on); onSelectedChange?.(!on); onClick?.(e); }} className={cn("flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING, className)} {...props}>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-foreground">{tiers} {tiers === 1 ? "tier" : "tiers"}</span>
        <span className="block break-words text-xs text-muted-foreground">{stand}</span>
      </span>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price}</span>
    </button>
  );
});
