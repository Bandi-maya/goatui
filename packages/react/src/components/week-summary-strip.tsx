"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeekDay { label: string; /** Active minutes. */ minutes: number; /** Whether a workout was logged. */ workout?: boolean }
export interface WeekSummaryStripProps extends React.HTMLAttributes<HTMLDivElement> {
  days: readonly WeekDay[];
  /** Weekly active-minute goal. */
  goalMinutes: number;
  onDaySelect?: (index: number) => void;
}

/** Seven day strip with active minutes, a workout mark per day and a total against the weekly goal. */
const WeekSummaryStrip = React.forwardRef<HTMLDivElement, WeekSummaryStripProps>(({ days, goalMinutes, onDaySelect, className, ...props }, ref) => {
  const total = days.reduce((a, d) => a + d.minutes, 0), max = Math.max(1, ...days.map((d) => d.minutes)), w = days.filter((d) => d.workout).length;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-semibold tabular-nums text-foreground">{total} <span className="font-normal text-muted-foreground">of {goalMinutes} min</span></p><p className="text-xs text-muted-foreground">{w} {w === 1 ? "workout" : "workouts"}</p></div>
      <div role="progressbar" aria-label="Weekly goal" aria-valuemin={0} aria-valuemax={goalMinutes} aria-valuenow={Math.min(total, goalMinutes)} className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${Math.min(total / goalMinutes, 1) * 100}%` }} /></div>
      <ul className="mt-3 grid grid-cols-7 gap-1.5">{days.map((d, i) => (
        <li key={i}><button type="button" onClick={() => onDaySelect?.(i)} aria-label={`${d.label}: ${d.minutes} minutes${d.workout ? ", workout" : ""}`} className="flex w-full flex-col items-center gap-1 rounded-md py-1 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span aria-hidden className="flex h-14 w-full items-end justify-center"><span className={cn("w-3/5 rounded-sm", d.minutes ? "bg-foreground" : "bg-muted")} style={{ height: `${Math.max((d.minutes / max) * 100, 6)}%` }} /></span>
          <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", d.workout ? "bg-primary" : "border border-border")} />
          <span aria-hidden className="text-[11px] text-muted-foreground">{d.label}</span>
        </button></li>))}</ul>
    </div>
  );
});
WeekSummaryStrip.displayName = "WeekSummaryStrip";

export { WeekSummaryStrip };
