"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PracticeTimerTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Seconds practised so far. The parent keeps the clock. */
  elapsed: number;
  /** Goal in minutes. */
  goalMinutes: number;
  /** Whether the clock is running. */
  running: boolean;
  /** Called by the Start, Pause or Resume button. */
  onToggle?: () => void;
}

/** A practice session timer tile. The time in minutes and seconds, a bar towards the goal, a state in words (Practising, Paused, Goal reached) and a Start, Pause or Resume button. The tile keeps no clock, the parent passes elapsed seconds. */
const PracticeTimerTile = React.forwardRef<HTMLDivElement, PracticeTimerTileProps>(({ elapsed, goalMinutes, running, onToggle, className, ...props }, ref) => {
  const e = Math.max(0, Math.floor(elapsed));
  const goal = goalMinutes * 60;
  const done = e >= goal;
  const mm = String(Math.floor(e / 60)).padStart(2, "0"), ss = String(e % 60).padStart(2, "0");
  const state = done ? "Goal reached" : running ? "Practising" : e === 0 ? "Ready" : "Paused";
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", running ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Practice session</p>
        <span role="status" className={cn("whitespace-nowrap rounded-md border-2 px-2 py-0.5 text-xs font-semibold", done ? "border-foreground bg-foreground text-background" : running ? "border-foreground text-foreground" : "border-dashed border-foreground text-foreground")}>{state}</span>
      </div>
      <p role="timer" aria-label={`${mm} minutes ${ss} seconds practised`} className="mt-2 text-5xl font-semibold tabular-nums leading-none text-foreground">{mm}:{ss}</p>
      <div role="progressbar" aria-label="Goal" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(e, goal)} className="mt-3 h-2.5 overflow-hidden rounded-sm border border-border bg-muted"><div className="h-full bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${goal ? Math.min(100, (e / goal) * 100) : 100}%` }} /></div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">Goal {goalMinutes} min</p>
      <button type="button" onClick={onToggle} className="mt-3 min-h-10 w-full rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{running ? "Pause" : e === 0 ? "Start" : "Resume"}</button>
    </div>
  );
});
PracticeTimerTile.displayName = "PracticeTimerTile";

export { PracticeTimerTile };
