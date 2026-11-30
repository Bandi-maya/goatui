"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ShuttlePickupSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  destination?: string;
  time?: string;
  seatsLeft?: number;
  onBook?: () => void;
}

/** Shuttle pickup slot row: a hotel shuttle departure with seats left and a book button. */
export const ShuttlePickupSlotRow = React.forwardRef<HTMLDivElement, ShuttlePickupSlotRowProps>(function ShuttlePickupSlotRow(
  { className, destination = "Airport terminal 2", time = "9:30 AM", seatsLeft = 3, onBook, ...props }, ref
) {
  const full = seatsLeft <= 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{destination}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{time} · <span className={cn(!full && seatsLeft <= 2 ? "text-warning" : full ? "text-destructive" : "")}>{full ? "Full" : `${seatsLeft} ${seatsLeft === 1 ? "seat" : "seats"} left`}</span></p>
      </div>
      <button type="button" disabled={full} onClick={onBook} className={cn("shrink-0 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors duration-150 ease-out motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}>Book</button>
    </div>
  );
});
