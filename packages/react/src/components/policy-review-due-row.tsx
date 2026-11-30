"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PolicyReviewDueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  policy?: string;
  lastReviewed?: string;
  cycleMonths?: number;
  overdueDays?: number;
}

/** Policy review due row: a governance policy with its review cycle and how overdue it is. */
export const PolicyReviewDueRow = React.forwardRef<HTMLDivElement, PolicyReviewDueRowProps>(function PolicyReviewDueRow(
  { className, policy = "Conflict of interest policy", lastReviewed = "last reviewed 14 Jan 2025", cycleMonths = 12, overdueDays = 0, ...props }, ref
) {
  const overdue = overdueDays > 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{policy}</p>
        <p className="break-words text-xs text-muted-foreground">{lastReviewed} · every <span className="tabular-nums">{cycleMonths}</span> months</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium tabular-nums", overdue ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success")}>{overdue ? `${overdueDays} days overdue` : "On schedule"}</span>
    </div>
  );
});
