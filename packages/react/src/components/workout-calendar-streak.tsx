"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MONTHS_FULL, WEEKDAYS_MIN, iso } from "../lib/date-shared";

export interface WorkoutCalendarStreakProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** First day of the displayed month. */
  month: Date;
  /** ISO dates with a completed workout. */
  workoutDays?: string[];
  /** Current consecutive-day streak. */
  streak?: number;
}

/** Workout calendar streak: month grid of trained days with the current streak. */
export const WorkoutCalendarStreak = React.forwardRef<HTMLDivElement, WorkoutCalendarStreakProps>(function WorkoutCalendarStreak(
  { className, month, workoutDays = [], streak, ...props }, ref
) {
  const y = month.getFullYear();
  const m = month.getMonth();
  const cells = React.useMemo(() => {
    const first = new Date(y, m, 1);
    const out: (Date | null)[] = Array(first.getDay()).fill(null);
    const days = new Date(y, m + 1, 0).getDate();
    for (let d = 1; d <= days; d++) out.push(new Date(y, m, d));
    while (out.length % 7) out.push(null);
    return out;
  }, [y, m]);
  const worked = React.useMemo(() => new Set(workoutDays), [workoutDays]);
  return (
    <div ref={ref} className={cn("w-64 rounded-xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{MONTHS_FULL[m]} {y}</p>
        {streak != null && <p className="text-xs tabular-nums text-muted-foreground"><span className="font-semibold text-success">{streak}</span> day streak</p>}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-0.5" role="img" aria-label={`${workoutDays.length} workouts in ${MONTHS_FULL[m]}`}>
        {WEEKDAYS_MIN.map((w, i) => (
          <span key={i} aria-hidden="true" className="py-0.5 text-center text-[10px] font-medium text-muted-foreground">{w}</span>
        ))}
        {cells.map((d, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={cn(
              "flex aspect-square items-center justify-center rounded-full text-[11px] tabular-nums",
              d && worked.has(iso(d)) ? "bg-success font-semibold text-success-foreground" : "text-muted-foreground"
            )}
          >
            {d ? d.getDate() : ""}
          </span>
        ))}
      </div>
    </div>
  );
});
