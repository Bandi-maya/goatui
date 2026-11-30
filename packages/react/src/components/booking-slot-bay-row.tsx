"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BookingSlotBayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  time?: string;
  bay?: string;
  duration?: string;
  full?: boolean;
  onChoose?: () => void;
}

/** Booking slot bay row: a wash time, which bay it runs in and how long it takes. Open slots can be chosen, full ones cannot. */
export const BookingSlotBayRow = React.forwardRef<HTMLDivElement, BookingSlotBayRowProps>(function BookingSlotBayRow(
  { className, time = "Sat 6 Dec, 10:30 AM", bay = "Bay 2, hand wash", duration = "Takes about 45 minutes", full = false, onChoose, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{time}</p>
        <p className="break-words text-xs text-muted-foreground">{bay}</p>
        <p className="break-words text-xs text-muted-foreground">{duration}</p>
      </div>
      {full ? (
        <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-border bg-muted text-muted-foreground")}>Full</span>
      ) : (
        <button type="button" onClick={onChoose} className={cn("shrink-0 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Choose</button>
      )}
    </div>
  );
});
