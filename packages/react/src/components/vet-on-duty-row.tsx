"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface VetOnDutyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  vet?: string;
  shift?: string;
  role?: string;
  onDuty?: boolean;
}

/** Vet on duty row: the vet on tonight with their shift and whether they are on duty now. */
export const VetOnDutyRow = React.forwardRef<HTMLDivElement, VetOnDutyRowProps>(function VetOnDutyRow(
  { className, vet = "Dr. Anita Rao", shift = "Tonight 8 PM to 8 AM", role = "Emergency vet", onDuty = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{vet}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{shift}</p>
        <p className="break-words text-xs text-muted-foreground">{role}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", onDuty ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{onDuty ? "On duty" : "Off shift"}</span>
    </div>
  );
});
