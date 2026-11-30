"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ActiveDay = "workout" | "rest" | "missed" | "today" | "future";

export interface ActiveDaysStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Days in order, oldest first. */
  days: readonly ActiveDay[];
  /** One short label per day, for example M T W. */
  labels?: readonly string[];
}

/** Current run of training days, counted back from the newest. Planned rest days keep the run, a missed day ends it. */
export const currentRun = (days: readonly ActiveDay[]) => {
  let n = 0;
  for (let i = days.length - 1; i >= 0; i--) { const d = days[i]; if (d === "future" || d === "today") continue; if (d === "missed") break; if (d === "workout") n++; }
  return n;
};

const WORD: Record<ActiveDay, string> = { workout: "trained", rest: "rest day", missed: "missed", today: "today", future: "upcoming" };

/** A row of recent days: a filled box with a tick for a workout, a dash for a planned rest, a cross for a missed day and a heavy ring for today. The run length is written beside it. */
const ActiveDaysStrip = React.forwardRef<HTMLDivElement, ActiveDaysStripProps>(({ days, labels, className, ...props }, ref) => {
  const run = currentRun(days);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{run > 0 ? `${run} ${run === 1 ? "workout" : "workouts"} in a row` : "No run yet"}<span className="ml-2 text-xs font-normal text-muted-foreground">Rest days keep it going</span></p>
      <ul className="mt-2 flex gap-1.5">
        {days.map((d, i) => (
          <li key={i} aria-label={`${labels?.[i] ?? `Day ${i + 1}`}: ${WORD[d]}`} className="flex flex-1 flex-col items-center gap-1">
            <span aria-hidden className={cn("flex h-8 w-full max-w-9 items-center justify-center rounded-md border-2", d === "workout" ? "border-foreground bg-foreground text-background" : d === "today" ? "border-foreground border-dashed text-foreground ring-2 ring-foreground ring-offset-2 ring-offset-card" : d === "future" ? "border-border" : d === "rest" ? "border-border text-muted-foreground" : "border-border text-foreground")}>
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{d === "workout" ? <path d="M4 10.5l4 4 8-9" /> : d === "rest" ? <path d="M5 10h10" /> : d === "missed" ? <path d="M5 5l10 10M15 5L5 15" /> : null}</svg>
            </span>
            {labels && <span className={cn("text-xs", d === "today" ? "font-semibold text-foreground" : "text-muted-foreground")}>{labels[i]}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
});
ActiveDaysStrip.displayName = "ActiveDaysStrip";

export { ActiveDaysStrip };
