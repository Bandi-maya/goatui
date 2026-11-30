"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ChargeState = "scheduled" | "charging" | "done";

export interface ChargeScheduleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  vehicle: string;
  /** Window text, for example 23:00 to 06:00. */
  window: string;
  /** Charge now, 0 to 100. */
  percent: number;
  /** Target charge, 0 to 100. */
  target: number;
  state: ChargeState;
  /** Whether the schedule is on. */
  enabled?: boolean;
  defaultEnabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
}

const WORD: Record<ChargeState, string> = { scheduled: "Scheduled", charging: "Charging", done: "Done" };

/** An EV charging schedule. Vehicle, window, a charge bar with a target tick, the state in words, and a switch that turns the schedule on or off with On and Off written beside it. */
const ChargeScheduleRow = React.forwardRef<HTMLDivElement, ChargeScheduleRowProps>(({ vehicle, window: win, percent, target, state, enabled, defaultEnabled = true, onEnabledChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultEnabled), on = enabled ?? inner, p = Math.max(0, Math.min(100, percent)), t = Math.max(0, Math.min(100, target));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", !on && "opacity-80", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{vehicle}</p><p className="text-xs text-muted-foreground">{win}</p></div>
        <button type="button" role="switch" aria-checked={on} aria-label={`Schedule for ${vehicle}`} onClick={() => { setInner(!on); onEnabledChange?.(!on); }} className="flex min-h-10 shrink-0 items-center gap-2 rounded-md px-1 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          {on ? "On" : "Off"}
          <span aria-hidden className={cn("flex h-5 w-9 items-center rounded-md border-2 border-foreground p-0.5", on ? "justify-end bg-foreground" : "justify-start")}><span className={cn("h-3 w-3 rounded-sm", on ? "bg-background" : "bg-foreground")} /></span>
        </button>
      </div>
      <div role="img" aria-label={`${p} percent, target ${t} percent`} className="relative mt-2 h-3 rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${p}%` }} /><span aria-hidden className="absolute -inset-y-1 w-0.5 bg-foreground ring-1 ring-card" style={{ left: `${t}%` }} /></div>
      <p className="mt-1 text-xs text-muted-foreground"><span className="font-semibold text-foreground">{on ? WORD[state] : "Paused"}</span>, <span className="tabular-nums">{p}%</span> now, target <span className="tabular-nums">{t}%</span>.</p>
    </div>
  );
});
ChargeScheduleRow.displayName = "ChargeScheduleRow";

export { ChargeScheduleRow };
