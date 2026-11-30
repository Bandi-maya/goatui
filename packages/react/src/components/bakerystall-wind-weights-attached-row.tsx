"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BakerystallWindWeightsAttachedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  attached?: boolean;
}

/** Bakerystall wind weights attached row: the wind weights and whether it is attached. */
export const BakerystallWindWeightsAttachedRow = React.forwardRef<HTMLDivElement, BakerystallWindWeightsAttachedRowProps>(function BakerystallWindWeightsAttachedRow(
  { className, item = "Wind weights, canopy legs", note = "Hung on each corner", attached = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", attached ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{attached ? "Attached" : "Not attached"}</span>
    </div>
  );
});
