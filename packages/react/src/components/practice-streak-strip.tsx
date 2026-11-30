"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PracticeDay {
  /** Short day label. */
  label: string;
  /** Minutes practised. */
  minutes: number;
}

export interface PracticeStreakStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  days: readonly PracticeDay[];
  /** Daily goal in minutes. */
  goal: number;
  /** Days in a row, counted by the parent. */
  streak: number;
}

/** A practice streak week strip. One bar per day sized by minutes with a dashed goal line, each bar labelled with its minutes and a tick when the goal was met, and the streak in words (5 day streak). */
const PracticeStreakStrip = React.forwardRef<HTMLDivElement, PracticeStreakStripProps>(({ days, goal, streak, className, ...props }, ref) => {
  const top = Math.max(goal * 1.25, ...days.map((d) => d.minutes), 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">This week</p>
        <p role="status" className="text-xs font-semibold text-foreground">{streak === 0 ? "No streak yet" : `${streak} day streak`}</p>
      </div>
      <ul className="relative mt-3 flex h-24 items-end gap-1.5">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-foreground" style={{ bottom: `${(goal / top) * 100}%` }} />
        {days.map((d) => { const met = d.minutes >= goal; return (
          <li key={d.label} aria-label={`${d.label}: ${d.minutes} minutes${met ? ", goal met" : ""}`} className="flex h-full flex-1 flex-col justify-end">
            <span className={cn("block w-full rounded-t-sm border-2 border-foreground", met ? "bg-foreground" : d.minutes === 0 ? "border-dashed border-border bg-transparent" : "bg-muted")} style={{ height: `${Math.max(4, (d.minutes / top) * 100)}%` }} />
          </li>
        ); })}
      </ul>
      <ul className="mt-1 flex gap-1.5 text-center text-xs tabular-nums text-foreground" aria-hidden>{days.map((d) => <li key={d.label} className="flex-1"><span className="block font-semibold">{d.label}</span><span className="block text-muted-foreground">{d.minutes}{d.minutes >= goal ? " ok" : ""}</span></li>)}</ul>
      <p className="mt-2 text-xs text-muted-foreground">Dashed line is the {goal} minute goal</p>
    </div>
  );
});
PracticeStreakStrip.displayName = "PracticeStreakStrip";

export { PracticeStreakStrip };
