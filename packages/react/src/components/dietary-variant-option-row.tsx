"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DietaryVariantOptionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: string;
  detail?: string;
  surcharge?: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Dietary variant option row: an eggless, vegan or gluten free version of the cake with its surcharge. */
export const DietaryVariantOptionRow = React.forwardRef<HTMLDivElement, DietaryVariantOptionRowProps>(function DietaryVariantOptionRow(
  { className, variant = "Eggless", detail = "Same flavours, baked with no eggs", surcharge = "+$6", selected = false, onSelectedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(selected);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{variant} <span className="text-xs font-normal tabular-nums text-muted-foreground">{surcharge}</span></p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={`${variant} version`} onClick={() => { setOn(!on); onSelectedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Selected" : "Select"}</button>
    </div>
  );
});
