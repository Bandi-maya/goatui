"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WheelhandoverCarParkedInBayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  parked?: boolean;
}

/** Wheelhandover car parked in bay row: the car and whether it is parked in its bay. */
export const WheelhandoverCarParkedInBayRow = React.forwardRef<HTMLDivElement, WheelhandoverCarParkedInBayRowProps>(function WheelhandoverCarParkedInBayRow(
  { className, item = "Car, parked in bay four", note = "Parked at the end of the day", parked = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", parked ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{parked ? "Parked" : "Not parked"}</span>
    </div>
  );
});
