"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FastingWindowTimerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Minutes since the fast began. Ignored when not fasting. */
  elapsedMinutes: number;
  /** Fast goal in hours. */
  goalHours?: number;
  fasting: boolean;
  /** For example Eating window closes 20:00. */
  note?: string;
  onToggle?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const hm = (m: number) => `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, "0")} min`;

/** A fasting timer. While fasting it shows time elapsed, time left and the stage as a word, Early, Midway, Final stretch or Goal reached, on a bar with quarter ticks. Outside a fast it says Eating window. One button starts or ends the fast. */
const FastingWindowTimer = React.forwardRef<HTMLDivElement, FastingWindowTimerProps>(({ elapsedMinutes, goalHours = 16, fasting, note, onToggle, className, ...props }, ref) => {
  const goal = goalHours * 60, share = fasting ? Math.min(1, elapsedMinutes / goal) : 0, left = Math.max(0, goal - elapsedMinutes);
  const stage = share >= 1 ? "Goal reached" : share >= 0.75 ? "Final stretch" : share >= 0.4 ? "Midway" : "Early";
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border bg-card p-3", fasting ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-semibold text-foreground">{fasting ? "Fasting" : "Eating window"}</p>{fasting && <p aria-live="polite" className="text-xs font-semibold text-foreground">{stage}</p>}</div>
      {fasting ? <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{hm(elapsedMinutes)}<span className="ml-2 text-xs font-normal text-muted-foreground">of {goalHours} h</span></p> : <p className="mt-1 text-sm text-muted-foreground">Eat when you like. Start a {goalHours} hour fast when you finish.</p>}
      <div role="progressbar" aria-label="Fast progress" aria-valuemin={0} aria-valuemax={goalHours} aria-valuenow={Math.round(share * goalHours * 10) / 10} className="relative mt-2 h-4 rounded-[3px] border-2 border-foreground">
        <div style={{ width: `${share * 100}%` }} className="h-full bg-foreground" />
        {[25, 50, 75].map((t) => <span key={t} aria-hidden style={{ left: `${t}%` }} className="absolute -inset-y-1 border-l-2 border-foreground" />)}
      </div>
      <div className="mt-2 flex items-center gap-2"><p className="flex-1 text-xs text-muted-foreground">{fasting ? (left > 0 ? `${hm(left)} to go` : "You can eat now") : note}{fasting && note ? `. ${note}` : ""}</p>
        {onToggle && <button type="button" onClick={onToggle} className={cn("min-h-10 rounded-md border-2 border-foreground px-4 text-sm font-semibold", fasting ? "bg-card text-foreground" : "bg-foreground text-background", focus)}>{fasting ? "End fast" : "Start fast"}</button>}
      </div>
    </div>
  );
});
FastingWindowTimer.displayName = "FastingWindowTimer";

export { FastingWindowTimer };
