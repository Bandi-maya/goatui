"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SightReadingScoreRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Exercise name or grade level. */
  exercise: string;
  /** Percent of notes right, 0 to 100. */
  score: number;
  /** Score last time, for the change line. */
  previous?: number;
  /** Target percent, marked on the bar. */
  target?: number;
}

/** A sight reading score row. The exercise, the score as a percent, a bar with a mark at the target, and the change since last time in words and an arrow (Up 6 points, Down 3 points, Same as last time). A line says Target met or how far off. */
const SightReadingScoreRow = React.forwardRef<HTMLDivElement, SightReadingScoreRowProps>(({ exercise, score, previous, target = 80, className, ...props }, ref) => {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  const d = previous === undefined ? null : s - Math.round(previous);
  const met = s >= target;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="break-words text-sm font-semibold text-foreground">{exercise}</p>
        <p className="text-lg font-semibold tabular-nums text-foreground">{s}%</p>
      </div>
      <div role="progressbar" aria-label="Notes right" aria-valuemin={0} aria-valuemax={100} aria-valuenow={s} className="relative mt-2 h-3 overflow-hidden rounded-sm border border-border bg-muted">
        <div className="h-full bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${s}%` }} />
        <span aria-hidden className="absolute inset-y-0 w-0.5 bg-background ring-1 ring-foreground" style={{ left: `${target}%` }} />
      </div>
      <div className="mt-1 flex items-center justify-between gap-2 text-xs font-semibold text-foreground">
        <span>{met ? `Target ${target}% met` : `${target - s} points to the ${target}% target`}</span>
        {d !== null && <span className="flex items-center gap-1 tabular-nums"><svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{d > 0 ? <path d="M10 16V4M5 9l5-5 5 5" /> : d < 0 ? <path d="M10 4v12M5 11l5 5 5-5" /> : <path d="M4 10h12" />}</svg>{d > 0 ? `Up ${d} points` : d < 0 ? `Down ${-d} points` : "Same as last time"}</span>}
      </div>
    </div>
  );
});
SightReadingScoreRow.displayName = "SightReadingScoreRow";

export { SightReadingScoreRow };
