"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface InpatientVisitingHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  hours?: string;
  ward?: string;
  open?: boolean;
}

/** Inpatient visiting hours row: the visiting window for the ward and whether visiting is open now. */
export const InpatientVisitingHoursRow = React.forwardRef<HTMLDivElement, InpatientVisitingHoursRowProps>(function InpatientVisitingHoursRow(
  { className, hours = "Visiting 11 AM to 12 noon, 5 PM to 6 PM", ward = "Overnight ward, ground floor", open = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{hours}</p>
        <p className="break-words text-xs text-muted-foreground">{ward}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", open ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{open ? "Visiting open" : "Not open"}</span>
    </div>
  );
});
