"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WaterStationNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  location?: string;
  note?: string;
  open?: boolean;
}

/** Water station note row: where the water and plain crackers are set out, with an open or closed badge. */
export const WaterStationNoteRow = React.forwardRef<HTMLDivElement, WaterStationNoteRowProps>(function WaterStationNoteRow(
  { className, location = "Water station by the bar", note = "Still water and plain crackers, self serve", open = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{location}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", open ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{open ? "Open" : "Closed"}</span>
    </div>
  );
});
