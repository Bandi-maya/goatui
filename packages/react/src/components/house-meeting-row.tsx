"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HouseMeetingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  date?: string;
  agenda?: string;
  place?: string;
  initial?: boolean;
  onGoingChange?: (value: boolean) => void;
}

/** House meeting row: the next house meeting with its agenda and a button to say you are going. */
export const HouseMeetingRow = React.forwardRef<HTMLDivElement, HouseMeetingRowProps>(function HouseMeetingRow(
  { className, date = "Sun 7 Dec, 6:00 PM", agenda = "Bills, bin rota and the new guest rule", place = "Living room", initial = false, onGoingChange, ...props }, ref
) {
  const [on, setOn] = React.useState(initial);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{date}</p>
        <p className="break-words text-xs text-muted-foreground">{agenda}</p>
        <p className="break-words text-xs text-muted-foreground">{place}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onGoingChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Going" : "RSVP"}</button>
    </div>
  );
});
