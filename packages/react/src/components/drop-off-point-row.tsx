"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DropOffPointRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  place?: string;
  hours?: string;
  distance?: string;
  open?: boolean;
}

/** Drop off point row: a place to leave a parcel, its opening hours and distance, with an open or closed badge. */
export const DropOffPointRow = React.forwardRef<HTMLDivElement, DropOffPointRowProps>(function DropOffPointRow(
  { className, place = "Main Street post office, counter 3", hours = "Open until 5:30 PM", distance = "350 m away", open = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{place}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{hours}</p>
        <p className="break-words text-xs text-muted-foreground">{distance}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", open ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{open ? "Open" : "Closed"}</span>
    </div>
  );
});
