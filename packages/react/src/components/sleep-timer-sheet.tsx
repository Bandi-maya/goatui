"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SleepTimerChoice { id: string; label: string }
export interface SleepTimerSheetProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Choices, such as 15 minutes or End of episode. */
  choices: readonly SleepTimerChoice[];
  /** Chosen id. Omit or null when no timer is set. */
  value?: string | null;
  /** Seconds left when a timer runs. */
  secondsLeft?: number;
  onChoose?: (id: string) => void;
  onTurnOff?: () => void;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A bottom sheet body for the sleep timer. A list of choices with a tick on the active one, a countdown when running and a Turn off button. */
const SleepTimerSheet = React.forwardRef<HTMLDivElement, SleepTimerSheetProps>(({ choices, value = null, secondsLeft, onChoose, onTurnOff, className, ...props }, ref) => (
  <div ref={ref} role="group" aria-label="Sleep timer" className={cn("w-full max-w-sm rounded-md border border-border bg-card p-2", className)} {...props}>
    <div className="flex items-center justify-between px-2 py-1"><h3 className="text-sm font-semibold text-foreground">Sleep timer</h3><p role="status" className="text-sm tabular-nums text-muted-foreground">{value && secondsLeft !== undefined ? `Stops in ${clock(secondsLeft)}` : "Off"}</p></div>
    <ul>
      {choices.map((c) => {
        const on = c.id === value;
        return (
          <li key={c.id}><button type="button" aria-pressed={on} onClick={() => onChoose?.(c.id)} className={cn("flex min-h-12 w-full items-center justify-between rounded-md px-3 text-left text-sm text-foreground", on ? "bg-muted font-semibold" : "hover:bg-muted", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{c.label}{on && <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M4 10.5l4 4 8-9" /></svg>}<span className="sr-only">{on ? ", selected" : ""}</span></button></li>
        );
      })}
    </ul>
    <button type="button" disabled={!value} onClick={onTurnOff} className={cn("mt-1 min-h-11 w-full rounded-md border border-border text-sm font-medium text-foreground disabled:opacity-40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Turn off timer</button>
  </div>
));
SleepTimerSheet.displayName = "SleepTimerSheet";

export { SleepTimerSheet };
