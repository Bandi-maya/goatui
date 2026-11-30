"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Habit {
  id: string;
  name: string;
  /** One flag per day column. */
  days: readonly boolean[];
}

export interface HabitTrackerGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  habits?: readonly Habit[];
  defaultHabits?: readonly Habit[];
  onHabitsChange?: (habits: Habit[], change: { habitId: string; day: number; done: boolean }) => void;
  dayLabels?: readonly string[];
  /** Streak ends on the last column when counting back. */
  title?: string;
}

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export function habitStreak(days: readonly boolean[]) {
  let s = 0;
  for (let i = days.length - 1; i >= 0 && days[i]; i--) s++;
  return s;
}

/** Weekly habit grid. Tap a cell to log a day, with streaks counted back from the last day. */
export const HabitTrackerGrid = React.forwardRef<HTMLDivElement, HabitTrackerGridProps>(
  ({ habits, defaultHabits = [], onHabitsChange, dayLabels = DAYS, title = "This week", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<readonly Habit[]>(defaultHabits);
    const list = habits ?? inner;
    const toggle = (hid: string, day: number) => {
      const next = list.map((h) => (h.id === hid ? { ...h, days: dayLabels.map((_, j) => (j === day ? !h.days[j] : !!h.days[j])) } : h));
      if (habits === undefined) setInner(next);
      onHabitsChange?.(next, { habitId: hid, day, done: !!next.find((h) => h.id === hid)?.days[day] });
    };
    const total = list.reduce((t, h) => t + h.days.filter(Boolean).length, 0);
    return (
      <div ref={ref} className={cn("w-fit min-w-0 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <h3 className="m-0 text-sm font-semibold">{title}</h3>
        <div className="mt-2 overflow-x-auto">
          <div className="grid items-center gap-x-0.5" style={{ gridTemplateColumns: `minmax(4rem,auto) repeat(${dayLabels.length}, minmax(0, 2.75rem))` }} role="group" aria-label="Habit tracker">
            <span />
            {dayLabels.map((d, i) => <span key={i} className="text-center text-xs font-medium text-muted-foreground">{d}</span>)}
            {list.map((h) => {
              const streak = habitStreak(h.days);
              return (
                <React.Fragment key={h.id}>
                  <span className="pr-2 text-sm font-medium">
                    {h.name}
                    <em className="block min-h-4 text-xs font-normal not-italic text-muted-foreground">{streak > 1 ? `${streak} day streak` : ""}</em>
                  </span>
                  {dayLabels.map((d, j) => {
                    const on = !!h.days[j];
                    return (
                      <button key={j} type="button" aria-pressed={on} aria-label={`${h.name}, day ${j + 1} ${d}: ${on ? "done" : "not done"}`} onClick={() => toggle(h.id, j)} className="grid h-11 w-full min-w-0 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <span className={cn("grid h-6 w-6 place-items-center rounded-full border sm:h-7 sm:w-7 text-primary-foreground transition-[background-color,border-color,transform] duration-150 ease-out", on ? "border-transparent bg-primary" : "border-border bg-muted", "[@media(hover:hover)]:hover:scale-105")}>
                          {on && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
                        </span>
                      </button>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </div>
        </div>
        <p aria-live="polite" className="m-0 mt-2 text-xs text-muted-foreground">{total} check-ins this week</p>
      </div>
    );
  },
);
HabitTrackerGrid.displayName = "HabitTrackerGrid";
