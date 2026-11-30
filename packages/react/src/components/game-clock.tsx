"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GameClockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds on the clock. */
  seconds: number;
  /** Count down instead of up. */
  countdown?: boolean;
  running?: boolean;
  /** Period label such as "2nd half". */
  period?: string;
  /** Stoppage time to show after the main time, in minutes. */
  added?: number;
  onTick?: (seconds: number) => void;
}

/** A match or game clock. Ticks each second while running, shows added time as +N, and names the period. The host owns the time, onTick reports each step. */
const GameClock = React.forwardRef<HTMLDivElement, GameClockProps>(({ seconds, countdown = false, running = false, period, added, onTick, className, ...props }, ref) => {
  const [s, setS] = React.useState(seconds);
  React.useEffect(() => setS(seconds), [seconds]);
  React.useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => { const n = countdown ? Math.max(s - 1, 0) : s + 1; setS(n); onTick?.(n); }, 1000);
    return () => clearTimeout(t);
  }, [running, s, countdown, onTick]);
  const mm = String(Math.floor(s / 60)).padStart(2, "0"), ss = String(s % 60).padStart(2, "0");
  return (
    <div ref={ref} role="timer" aria-label={`${period ? period + ", " : ""}${Math.floor(s / 60)} minutes ${s % 60} seconds${running ? "" : ", paused"}`} className={cn("inline-flex flex-col items-center rounded-md border border-border bg-card px-4 py-2", className)} {...props}>
      <span className="text-3xl font-semibold tabular-nums text-foreground" aria-hidden>{mm}:{ss}{added ? <span className="ml-1 text-base text-muted-foreground">+{added}</span> : null}</span>
      <span aria-hidden className="text-[11px] uppercase tracking-wide text-muted-foreground">{period ?? ""}{period ? " · " : ""}{running ? "Running" : "Paused"}</span>
    </div>
  );
});
GameClock.displayName = "GameClock";

export { GameClock };
