"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TipElectricalRecyclingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  container?: string;
  note?: string;
  open?: boolean;
}

/** Tip electrical recycling row: the electrical recycling container and whether it is open. */
export const TipElectricalRecyclingRow = React.forwardRef<HTMLDivElement, TipElectricalRecyclingRowProps>(function TipElectricalRecyclingRow(
  { className, container = "Small electricals container", note = "Next to the reuse shop", open = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{container}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", open ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{open ? "Open" : "Full"}</span>
    </div>
  );
});
