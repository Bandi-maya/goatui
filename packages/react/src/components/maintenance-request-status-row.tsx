"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MaintenanceStep = "submitted" | "assigned" | "in-progress" | "done";

export interface MaintenanceRequestStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  issue?: string;
  unit?: string;
  step?: MaintenanceStep;
}

const STEPS: MaintenanceStep[] = ["submitted", "assigned", "in-progress", "done"];
const LABEL: Record<MaintenanceStep, string> = { submitted: "Submitted", assigned: "Assigned", "in-progress": "In progress", done: "Done" };

/** Maintenance request status row: an open job with a four step progress bar. */
export const MaintenanceRequestStatusRow = React.forwardRef<HTMLDivElement, MaintenanceRequestStatusRowProps>(function MaintenanceRequestStatusRow(
  { className, issue = "Kitchen tap leaking under the sink", unit = "Flat 4B", step = "assigned", ...props }, ref
) {
  const idx = STEPS.indexOf(step);
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{issue}</p>
        <p className={cn("shrink-0 text-xs font-medium", step === "done" ? "text-success" : "text-primary")}>{LABEL[step]}</p>
      </div>
      <div role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={idx + 1} aria-label={`${LABEL[step]}, step ${idx + 1} of 4`} className="mt-1.5 flex gap-1">
        {STEPS.map((s, i) => (
          <span key={s} className={cn("h-1.5 flex-1 rounded-full", i <= idx ? (step === "done" ? "bg-success" : "bg-primary") : "bg-muted")} />
        ))}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{unit}</p>
    </div>
  );
});
