"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AdjusterVisitAppointmentRowProps extends Base {
  adjuster: string;
  /** Visit date and time as text. The app chooses it. */
  when: string;
  status: "scheduled" | "completed" | "canceled";
}

/** Adjuster visit appointment. Shows a fixed time and says Scheduled, Completed or Canceled. No slot picker. */
export const AdjusterVisitAppointmentRow = React.forwardRef<HTMLDivElement, AdjusterVisitAppointmentRowProps>(({ adjuster, when, status, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? `Visit with ${adjuster}`}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{when}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "scheduled" ? "bg-primary/10" : status === "completed" ? "bg-success/15" : "bg-muted")}>{status === "scheduled" ? "Scheduled" : status === "completed" ? "Completed" : "Canceled"}</span>
    </div>
  );
});
AdjusterVisitAppointmentRow.displayName = "AdjusterVisitAppointmentRow";
