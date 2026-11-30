"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SlopeNightSkiingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  session?: string;
  note?: string;
  on?: boolean;
}

/** Slope night skiing row: the night skiing session and whether it is on. */
export const SlopeNightSkiingRow = React.forwardRef<HTMLDivElement, SlopeNightSkiingRowProps>(function SlopeNightSkiingRow(
  { className, session = "Night skiing, Friday from 6 PM", note = "Floodlit runs on the lower mountain", on = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{session}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", on ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{on ? "On" : "Off"}</span>
    </div>
  );
});
