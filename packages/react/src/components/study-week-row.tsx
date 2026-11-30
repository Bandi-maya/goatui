"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudyDay { label: string; /** Minutes studied. */ minutes: number }

export interface StudyWeekRowProps extends React.HTMLAttributes<HTMLDivElement> {
  days: readonly StudyDay[];
  /** Daily goal in minutes. A day at or above it is filled. */
  goalMinutes: number;
  /** Index of today, which is outlined. */
  todayIndex?: number;
}

/** Seven columns of study time against a daily goal. Bars grow with minutes, days that hit the goal are solid, and the total sits on top. */
const StudyWeekRow = React.forwardRef<HTMLDivElement, StudyWeekRowProps>(({ days, goalMinutes, todayIndex, className, ...props }, ref) => {
  const max = Math.max(goalMinutes, ...days.map((d) => d.minutes), 1);
  const total = days.reduce((s, d) => s + d.minutes, 0);
  const hit = days.filter((d) => d.minutes >= goalMinutes).length;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-medium text-foreground">This week</p><p className="text-xs tabular-nums text-muted-foreground">{Math.floor(total / 60)}h {total % 60}m · goal met {hit} of {days.length} days</p></div>
      <ul className="mt-3 flex h-28 items-end gap-2">
        {days.map((d, i) => {
          const met = d.minutes >= goalMinutes;
          return (
            <li key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-[11px] tabular-nums text-muted-foreground">{d.minutes || ""}</span>
              <span role="img" aria-label={`${d.label}: ${d.minutes} minutes${met ? ", goal met" : ""}`} className={cn("w-full rounded-sm transition-[height] duration-300", met ? "bg-primary" : "bg-muted", i === todayIndex && "ring-2 ring-foreground")} style={{ height: `${Math.max((d.minutes / max) * 72, d.minutes ? 4 : 2)}px` }} />
              <span aria-hidden className={cn("text-[11px]", i === todayIndex ? "font-semibold text-foreground" : "text-muted-foreground")}>{d.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
StudyWeekRow.displayName = "StudyWeekRow";

export { StudyWeekRow };
