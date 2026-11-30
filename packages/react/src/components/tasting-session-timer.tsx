"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TastingSessionTimerProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Seconds elapsed. The app owns the clock. */
  elapsed: number;
  /** Target length in seconds. */
  target?: number;
  running: boolean;
  onToggle: () => void;
  onReset?: () => void;
  /** Phase name, for example "Steep" or "Swirl and sniff". */
  phase?: string;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Session timer face with start, pause and reset. Controlled: the app ticks elapsed. */
export const TastingSessionTimer = React.forwardRef<HTMLDivElement, TastingSessionTimerProps>(({ elapsed, target, running, onToggle, onReset, phase, className, label, ...props }, ref) => {
  const pct = target ? Math.min(100, (elapsed / target) * 100) : 0;
  const done = target !== undefined && elapsed >= target;
  const btn = "box-border h-9 appearance-none rounded-lg px-4 text-sm font-semibold transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-xs gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
      {phase && <span className="text-xs text-muted-foreground">{phase}</span>}
      <span role="timer" aria-label={label ?? "Session time"} className="text-4xl font-bold tabular-nums text-foreground">{clock(elapsed)}{target !== undefined && <span className="text-base font-medium text-muted-foreground"> / {clock(target)}</span>}</span>
      {target !== undefined && <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", done ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} /></div>}
      <p role="status" className="m-0 min-h-4 text-xs text-muted-foreground">{done ? "Time is up" : running ? "Running" : elapsed > 0 ? "Paused" : "Ready"}</p>
      <div className="flex gap-2">
        <button type="button" onClick={onToggle} className={cn(btn, "flex-1 border-0 bg-primary text-primary-foreground")}>{running ? "Pause" : elapsed > 0 ? "Resume" : "Start"}</button>
        {onReset && <button type="button" onClick={onReset} disabled={elapsed === 0} className={cn(btn, "border border-border bg-transparent text-foreground disabled:opacity-40")}>Reset</button>}
      </div>
    </div>
  );
});
TastingSessionTimer.displayName = "TastingSessionTimer";
