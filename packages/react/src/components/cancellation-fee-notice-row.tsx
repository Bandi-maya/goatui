"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CancellationFeeNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  fee?: string;
  reason?: string;
  waived?: boolean;
}

/** Cancellation fee notice row: a fee for cancelling after the driver was on the way, or waived. */
export const CancellationFeeNoticeRow = React.forwardRef<HTMLDivElement, CancellationFeeNoticeRowProps>(function CancellationFeeNoticeRow(
  { className, fee = "$4.00", reason = "Cancelled 6 min after the driver was assigned", waived = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{waived ? "Cancellation fee waived" : "Cancellation fee"}</p>
        <p className="break-words text-xs text-muted-foreground">{reason}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums", waived ? "border-success/40 bg-success/10 text-success line-through" : "border-destructive/40 bg-destructive/10 text-destructive")}>{fee}</span>
    </div>
  );
});
