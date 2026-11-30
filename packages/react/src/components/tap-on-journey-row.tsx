"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface TapOnJourneyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  route?: string;
  tappedOn?: string;
  since?: string;
  fareSoFar?: string;
  remind?: boolean;
  onRemindChange?: (remind: boolean) => void;
}

/** Tap on journey row: a live journey with where you tapped on, the fare so far and a tap off reminder. */
export const TapOnJourneyRow = React.forwardRef<HTMLDivElement, TapOnJourneyRowProps>(function TapOnJourneyRow(
  { className, route = "42", tappedOn = "Elm Grove", since = "Tapped on 8:05 AM", fareSoFar = "$1.70", remind = false, onRemindChange, ...props }, ref
) {
  const [on, setOn] = React.useState(remind);
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md bg-primary px-1.5 text-sm font-bold text-primary-foreground">{route}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{tappedOn}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{since} · {fareSoFar} so far</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onRemindChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Reminder on" : "Remind me"}</button>
    </div>
  );
});
