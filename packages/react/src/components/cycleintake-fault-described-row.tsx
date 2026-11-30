"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CycleintakeFaultDescribedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  described?: boolean;
}

/** Cycleintake fault described row: the fault and whether it is described. */
export const CycleintakeFaultDescribedRow = React.forwardRef<HTMLDivElement, CycleintakeFaultDescribedRowProps>(function CycleintakeFaultDescribedRow(
  { className, item = "Fault, clicking from the pedals", note = "Described by the owner", described = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", described ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{described ? "Described" : "Not described"}</span>
    </div>
  );
});
