"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WakeUpCallSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  time?: string;
  day?: string;
  set?: boolean;
  onSetChange?: (set: boolean) => void;
}

/** Wake up call slot row: a wake up time on a given day with a set toggle. */
export const WakeUpCallSlotRow = React.forwardRef<HTMLDivElement, WakeUpCallSlotRowProps>(function WakeUpCallSlotRow(
  { className, time = "6:15 AM", day = "Tomorrow, Mon 1 Dec", set = false, onSetChange, ...props }, ref
) {
  const [on, setOn] = React.useState(set);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-lg font-bold tabular-nums text-foreground">{time}</p>
        <p className="break-words text-xs text-muted-foreground">{day}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onSetChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Call set" : "Set call"}</button>
    </div>
  );
});
