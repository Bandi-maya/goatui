"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TipSplitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  role?: string;
  people?: number;
  sharePercent?: number;
  amount?: string;
}

/** Tip split row: one role's share of tonight's tip pool. */
export const TipSplitRow = React.forwardRef<HTMLDivElement, TipSplitRowProps>(function TipSplitRow(
  { className, role = "Servers", people = 4, sharePercent = 70, amount = "₹9,240", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{role}</p>
        <p className="break-words text-xs text-muted-foreground">{people} people · {sharePercent}% of pool</p>
      </div>
      <div
        className="h-1.5 w-16 shrink-0 rounded-full bg-muted"
        role="img"
        aria-label={`${role}: ${sharePercent} percent of the tip pool`}
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${sharePercent}%` }} />
      </div>
      <p className="w-16 shrink-0 text-right text-sm font-semibold tabular-nums text-foreground">{amount}</p>
    </div>
  );
});
