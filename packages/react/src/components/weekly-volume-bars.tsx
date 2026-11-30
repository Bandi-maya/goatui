"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VolumeDay { id: string; label: string; /** Sets or volume for the day. */ value: number }

export interface WeeklyVolumeBarsProps extends React.HTMLAttributes<HTMLDivElement> {
  days: readonly VolumeDay[];
  /** Id of today. It gets a heavy outline and the word Today. */
  todayId?: string;
  /** Weekly goal. Draws a goal line and says how far along the week is. */
  goal?: number;
  unit?: string;
}

/** Seven bars for training volume by day. Every bar has its number above it, today is outlined and labelled, and the total against the goal is written out. */
const WeeklyVolumeBars = React.forwardRef<HTMLDivElement, WeeklyVolumeBarsProps>(({ days, todayId, goal, unit = "sets", className, ...props }, ref) => {
  const total = days.reduce((a, d) => a + d.value, 0), max = Math.max(1, ...days.map((d) => d.value));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-semibold text-foreground">This week</p><p className="text-sm tabular-nums text-foreground">{total}{goal ? ` of ${goal}` : ""} {unit}</p></div>
      <ul className="mt-3 flex h-28 items-end gap-2">
        {days.map((d) => {
          const today = d.id === todayId;
          return (
            <li key={d.id} aria-label={`${d.label}: ${d.value} ${unit}${today ? ", today" : ""}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-xs tabular-nums text-foreground">{d.value}</span>
              <span aria-hidden style={{ height: `${Math.max(d.value > 0 ? 6 : 2, (d.value / max) * 72)}px` }} className={cn("w-full rounded-t-md", d.value > 0 ? "bg-foreground" : "bg-border", today && "outline outline-2 outline-offset-2 outline-foreground")} />
              <span className={cn("text-xs", today ? "font-semibold text-foreground" : "text-muted-foreground")}>{d.label}</span>
            </li>
          );
        })}
      </ul>
      {goal ? <div className="mt-3"><div role="progressbar" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(total, goal)} aria-label="Weekly goal" className="h-2 rounded-[3px] border border-border"><div style={{ width: `${Math.min(100, (total / goal) * 100)}%` }} className="h-full rounded-[2px] bg-foreground" /></div><p className="mt-1 text-xs text-muted-foreground">{total >= goal ? "Goal reached" : `${goal - total} ${unit} to go`}</p></div> : null}
    </div>
  );
});
WeeklyVolumeBars.displayName = "WeeklyVolumeBars";

export { WeeklyVolumeBars };
