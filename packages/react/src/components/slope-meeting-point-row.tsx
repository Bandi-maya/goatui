"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SlopeMeetingPointRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  point?: string;
  note?: string;
  confirmed?: boolean;
}

/** Slope meeting point row: the ski school meeting point and whether it is confirmed. */
export const SlopeMeetingPointRow = React.forwardRef<HTMLDivElement, SlopeMeetingPointRowProps>(function SlopeMeetingPointRow(
  { className, point = "Ski school flag, bottom of the chairlift", note = "Meet 15 minutes before the class", confirmed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{point}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", confirmed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{confirmed ? "Confirmed" : "Not confirmed"}</span>
    </div>
  );
});
