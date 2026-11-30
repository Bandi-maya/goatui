"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LiftStatus = "open" | "closed" | "hold";

export interface LiftOperatingHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  lift?: string;
  opensAt?: string;
  closesAt?: string;
  status?: LiftStatus;
  note?: string;
}

const TONE: Record<LiftStatus, string> = {
  open: "border-success/40 bg-success/10 text-success",
  closed: "border-border bg-muted text-muted-foreground",
  hold: "border-warning/40 bg-warning/10 text-warning",
};
const LABEL: Record<LiftStatus, string> = { open: "Open", closed: "Closed", hold: "On hold" };

/** Lift operating hours row: lift name, opening window and live state. */
export const LiftOperatingHoursRow = React.forwardRef<HTMLDivElement, LiftOperatingHoursRowProps>(function LiftOperatingHoursRow(
  { className, lift = "Summit Express chairlift", opensAt = "8:30 AM", closesAt = "4:00 PM", status = "open", note, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{lift}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{opensAt} to {closesAt}{note ? ` · ${note}` : ""}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium", TONE[status])}>{LABEL[status]}</span>
    </div>
  );
});
