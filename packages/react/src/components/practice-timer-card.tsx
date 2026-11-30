"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface PracticeTimerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  piece?: string;
  elapsedMin?: number;
  targetMin?: number;
  running?: boolean;
  defaultRunning?: boolean;
  onRunningChange?: (running: boolean) => void;
}

/** Practice session timer card: piece, elapsed vs target, start/pause. */
export const PracticeTimerCard = React.forwardRef<HTMLDivElement, PracticeTimerCardProps>(function PracticeTimerCard(
  { className, piece = "Clair de lune", elapsedMin = 18, targetMin = 45, running, defaultRunning = false, onRunningChange, ...props }, ref
) {
  const [isRunning, setRunning] = useControllable<boolean | undefined>(running, defaultRunning, (v) => v !== undefined && onRunningChange?.(v));
  const pct = targetMin > 0 ? Math.min(100, Math.round((elapsedMin / targetMin) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{piece}</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">target {targetMin}m</span>
      </div>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{elapsedMin}<span className="text-base font-normal text-muted-foreground"> min</span></p>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={targetMin} aria-valuenow={elapsedMin} aria-label={`${piece} practice: ${pct}% of target`} className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none", isRunning && "animate-pulse motion-reduce:animate-none")} style={{ width: `${pct}%` }} />
      </div>
      <button
        type="button"
        aria-pressed={isRunning}
        onClick={() => setRunning(!isRunning)}
        className={cn("mt-3 w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors", isRunning ? "border border-border bg-background text-foreground hover:bg-muted" : "bg-primary text-primary-foreground hover:bg-primary/90", FOCUS_RING)}
      >
        {isRunning ? "Pause" : "Start practice"}
      </button>
    </div>
  );
});
