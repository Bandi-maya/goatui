"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DriverShiftHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  driver?: string;
  shift?: string;
  hoursWorked?: number;
  maxHours?: number;
}

/** Driver shift hours row: a driver, their shift and a bar of hours worked against the daily limit. */
export const DriverShiftHoursRow = React.forwardRef<HTMLDivElement, DriverShiftHoursRowProps>(function DriverShiftHoursRow(
  { className, driver = "Suresh Kumar", shift = "6 AM to 4 PM", hoursWorked = 7, maxHours = 10, ...props }, ref
) {
  const pct = maxHours > 0 ? Math.min(100, Math.round((hoursWorked / maxHours) * 100)) : 0;
  const over = hoursWorked >= maxHours;
  const near = !over && pct >= 85;
  const note = over ? "Limit reached, take off the road" : near ? "Close to the limit" : `${maxHours - hoursWorked} h left`;
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{driver}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{shift}</p>
      </div>
      <div role="img" aria-label={`${hoursWorked} of ${maxHours} hours worked`} className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-all duration-200 ease-out motion-reduce:transition-none", over ? "bg-destructive" : near ? "bg-warning" : "bg-primary")} style={{ width: `${pct}%` }} />
      </div>
      <p className={cn("mt-1 text-xs tabular-nums", over ? "font-medium text-destructive" : near ? "text-warning" : "text-muted-foreground")}>{hoursWorked} of {maxHours} h worked · {note}</p>
    </div>
  );
});
