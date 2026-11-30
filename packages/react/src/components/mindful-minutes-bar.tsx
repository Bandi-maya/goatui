"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MindfulDay { id: string; label: string; minutes: number }

export interface MindfulMinutesBarProps extends React.HTMLAttributes<HTMLDivElement> {
  days: readonly MindfulDay[];
  /** Daily goal in minutes. */
  goal: number;
}

/** Days in a row, counted back from the newest, that reached the goal. */
export const mindfulStreak = (days: readonly MindfulDay[], goal: number) => { let n = 0; for (let i = days.length - 1; i >= 0; i--) { if (days[i].minutes >= goal) n++; else break; } return n; };

/** Daily mindful minutes as bars with a dashed goal line. Days that reach the goal get a tick and the streak of such days is written at the top, so goal state is never colour only. */
const MindfulMinutesBar = React.forwardRef<HTMLDivElement, MindfulMinutesBarProps>(({ days, goal, className, ...props }, ref) => {
  const streak = mindfulStreak(days, goal), max = Math.max(goal * 1.3, ...days.map((d) => d.minutes)), h = 80;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{streak > 0 ? `${streak} ${streak === 1 ? "day" : "days"} at ${goal} min or more` : `Goal is ${goal} min a day`}<span className="ml-2 text-xs font-normal text-muted-foreground">{days.reduce((a, d) => a + d.minutes, 0)} min total, dashed line is the goal</span></p>
      <div className="relative mt-3" style={{ height: h + 36 }}>
        <span aria-hidden style={{ bottom: 18 + (goal / max) * h }} className="absolute inset-x-0 border-t-2 border-dashed border-foreground" />
        <ul className="absolute inset-x-0 bottom-0 flex items-end gap-2">
          {days.map((d) => {
            const met = d.minutes >= goal;
            return (
              <li key={d.id} aria-label={`${d.label}: ${d.minutes} minutes${met ? ", goal met" : ""}`} className="flex flex-1 flex-col items-center justify-end gap-0.5">
                <span aria-hidden className="relative z-10 flex h-4 items-center rounded-[3px] bg-card px-0.5 text-xs tabular-nums text-foreground">{met && <svg viewBox="0 0 20 20" className="mr-0.5 h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{d.minutes}</span>
                <span aria-hidden style={{ height: Math.max(2, (d.minutes / max) * h) }} className={cn("w-full rounded-t-md", met ? "bg-foreground" : "border-2 border-b-0 border-foreground bg-muted")} />
                <span className="h-4 text-xs text-muted-foreground">{d.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
});
MindfulMinutesBar.displayName = "MindfulMinutesBar";

export { MindfulMinutesBar };
