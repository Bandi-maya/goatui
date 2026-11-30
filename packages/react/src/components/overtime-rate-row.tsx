"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface OvertimeRateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  trigger?: string;
  note?: string;
  rate?: string;
}

/** Overtime rate row: when overtime starts, the note and the hourly rate that applies after it. */
export const OvertimeRateRow = React.forwardRef<HTMLDivElement, OvertimeRateRowProps>(function OvertimeRateRow(
  { className, trigger = "After 6 PM on the booked day", note = "Charged in 30 minute blocks", rate = "$95 per hour", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{trigger}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{rate}</span>
    </div>
  );
});
