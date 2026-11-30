"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FundedHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  term?: string;
  used?: number;
  funded?: number;
}

/** Funded hours row: hours used against the funded allowance, with a badge when the allowance is passed. */
export const FundedHoursRow = React.forwardRef<HTMLDivElement, FundedHoursRowProps>(function FundedHoursRow(
  { className, term = "Autumn term", used = 12, funded = 15, ...props }, ref
) {
  const over = used > funded;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{term}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{used} of {funded} funded hours used a week</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", over ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success")}>{over ? `${used - funded} h over` : `${funded - used} h left`}</span>
    </div>
  );
});
