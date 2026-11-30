"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FollowUpBookingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  date?: string;
  clinic?: string;
  note?: string;
  booked?: boolean;
  onBookedChange?: (booked: boolean) => void;
}

/** Follow up booking row: a follow up slot at the clinic with a button to book it. */
export const FollowUpBookingRow = React.forwardRef<HTMLDivElement, FollowUpBookingRowProps>(function FollowUpBookingRow(
  { className, date = "Thu 4 Dec, 10:30 AM", clinic = "Day clinic, room 2", note = "Recheck with the vet who saw the pet", booked = false, onBookedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(booked);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{date}</p>
        <p className="break-words text-xs text-muted-foreground">{clinic}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onBookedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary", FOCUS_RING)}>{on ? "Booked" : "Book"}</button>
    </div>
  );
});
