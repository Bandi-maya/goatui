"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CheckUpIntervalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  interval?: string;
  nextDue?: string;
}

/** Check-up interval row: the agreed gap between check-ups and the next due date. */
export const CheckUpIntervalRow = React.forwardRef<HTMLDivElement, CheckUpIntervalRowProps>(function CheckUpIntervalRow(
  { className, interval = "Every 6 months", nextDue = "Next due 14 Jan 2027", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{interval}</p>
        <p className="break-words text-xs text-muted-foreground">{nextDue}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-primary/40 bg-primary/10 text-primary")}>{"Check-up"}</span>
    </div>
  );
});
