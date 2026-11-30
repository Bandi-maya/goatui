"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SlopeRestaurantBookingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  table?: string;
  note?: string;
  booked?: boolean;
}

/** Slope restaurant booking row: the mountain restaurant table and whether it is booked. */
export const SlopeRestaurantBookingRow = React.forwardRef<HTMLDivElement, SlopeRestaurantBookingRowProps>(function SlopeRestaurantBookingRow(
  { className, table = "Table for 4 at the mountain restaurant", note = "12:30 PM, terrace side", booked = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{table}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", booked ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{booked ? "Booked" : "Not booked"}</span>
    </div>
  );
});
