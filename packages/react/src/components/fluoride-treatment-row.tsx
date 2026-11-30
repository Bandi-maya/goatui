"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FluorideTreatmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  treatment?: string;
  lastApplied?: string;
  nextEligible?: string;
  eligibleNow?: boolean;
}

/** Fluoride treatment row: in-office application with next eligible date. */
export const FluorideTreatmentRow = React.forwardRef<HTMLDivElement, FluorideTreatmentRowProps>(function FluorideTreatmentRow(
  {
    className,
    treatment = "Fluoride varnish",
    lastApplied = "14 Jun",
    nextEligible = "14 Dec",
    eligibleNow = false,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{treatment}</p>
        <p className="break-words text-xs text-muted-foreground">Last applied {lastApplied} · plan covers one per 6 months</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium tabular-nums", eligibleNow ? "bg-success/10 text-success" : "bg-muted text-muted-foreground")}>
        {eligibleNow ? "Eligible now" : `Next ${nextEligible}`}
      </span>
    </div>
  );
});
