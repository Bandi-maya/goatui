"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FlightOfTastingsRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title" | "onSelect"> {
  flight?: string;
  wines?: string;
  price?: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Flight of tastings row: a flight with how many wines it holds and the price. Selectable. */
export const FlightOfTastingsRow = React.forwardRef<HTMLButtonElement, FlightOfTastingsRowProps>(function FlightOfTastingsRow(
  { className, flight = "Old world reds flight", wines = "Four wines, 50 ml each", price = "$28", selected = false, onSelectedChange, onClick, ...props }, ref
) {
  const [on, setOn] = React.useState(selected);
  return (
    <button ref={ref} type="button" aria-pressed={on} onClick={(e) => { setOn(!on); onSelectedChange?.(!on); onClick?.(e); }} className={cn("flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING, className)} {...props}>
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-medium text-foreground">{flight}</span>
        <span className="block break-words text-xs text-muted-foreground">{wines}</span>
      </span>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price}</span>
    </button>
  );
});
