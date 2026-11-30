"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReadingGoalRingProps extends React.HTMLAttributes<HTMLDivElement> {
  read?: number;
  goal?: number;
  year?: number;
}

/** Reading goal ring: books read against the annual goal. */
export const ReadingGoalRing = React.forwardRef<HTMLDivElement, ReadingGoalRingProps>(function ReadingGoalRing(
  { className, read = 23, goal = 40, year = 2026, ...props }, ref
) {
  const pct = goal > 0 ? Math.min(1, read / goal) : 0;
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div ref={ref} className={cn("flex w-full max-w-xs items-center gap-4 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="relative size-20 shrink-0" role="progressbar" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={read} aria-label={`${year} reading goal: ${read} of ${goal} books`}>
        <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" strokeWidth="8" className="stroke-muted" />
          <circle cx="40" cy="40" r={r} fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-primary transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold tabular-nums text-foreground">{Math.round(pct * 100)}%</span>
      </div>
      <div className="min-w-0">
        <p className="break-words text-sm font-semibold text-foreground">{year} reading goal</p>
        <p className="break-words text-sm tabular-nums text-muted-foreground">{read} of {goal} books</p>
        <p className="break-words text-xs text-muted-foreground">{goal - read > 0 ? `${goal - read} to go` : "Goal reached"}</p>
      </div>
    </div>
  );
});
