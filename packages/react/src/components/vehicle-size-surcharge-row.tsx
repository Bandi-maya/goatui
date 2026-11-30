"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface VehicleSizeSurchargeRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title" | "onSelect"> {
  size?: string;
  example?: string;
  surcharge?: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Vehicle size surcharge row: a vehicle class with an example and the extra charge. Selectable. */
export const VehicleSizeSurchargeRow = React.forwardRef<HTMLButtonElement, VehicleSizeSurchargeRowProps>(function VehicleSizeSurchargeRow(
  { className, size = "Large SUV", example = "Seven seaters and long wheelbase vans", surcharge = "+$8", selected = false, onSelectedChange, onClick, ...props }, ref
) {
  const [on, setOn] = React.useState(selected);
  return (
    <button ref={ref} type="button" aria-pressed={on} onClick={(e) => { setOn(!on); onSelectedChange?.(!on); onClick?.(e); }} className={cn("flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING, className)} {...props}>
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-medium text-foreground">{size}</span>
        <span className="block break-words text-xs text-muted-foreground">{example}</span>
      </span>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{surcharge}</span>
    </button>
  );
});
