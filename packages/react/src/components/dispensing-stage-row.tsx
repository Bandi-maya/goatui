"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DispensingStageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  stage?: string;
  note?: string;
  ready?: boolean;
}

/** Dispensing stage row: the stage of the order and whether it is ready. */
export const DispensingStageRow = React.forwardRef<HTMLDivElement, DispensingStageRowProps>(function DispensingStageRow(
  { className, stage = "Order for 3 items", note = "Checked by the pharmacist", ready = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{stage}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", ready ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{ready ? "Ready" : "In progress"}</span>
    </div>
  );
});
