"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, toggleBase, useControllable } from "../lib/health-utils";

export interface HabitRow {
  id: string;
  name: string;
}

export interface HabitStreakGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  habits: readonly HabitRow[];
  /** One short label per day column, oldest first. */
  days: readonly string[];
  /** Done flags per habit id, one per day. */
  done?: Record<string, readonly boolean[]>;
  defaultDone?: Record<string, readonly boolean[]>;
  onDoneChange?: (done: Record<string, readonly boolean[]>) => void;
}

/** Habits by day. Each cell is a toggle. The streak counts trailing done days. */
const HabitStreakGrid = React.forwardRef<HTMLDivElement, HabitStreakGridProps>(({ habits, days, done, defaultDone = {}, onDoneChange, className, ...props }, ref) => {
  const [state, setState] = useControllable(done, defaultDone, onDoneChange);
  const streak = (id: string) => {
    const row = state[id] ?? [];
    let n = 0;
    for (let i = days.length - 1; i >= 0 && row[i]; i--) n++;
    return n;
  };
  const toggle = (id: string, i: number) => {
    const row = Array.from({ length: days.length }, (_, k) => Boolean(state[id]?.[k]));
    row[i] = !row[i];
    setState({ ...state, [id]: row });
  };
  return (
    <div ref={ref} role="group" aria-label="Habits" className={cn(cardShell, "max-w-[460px] overflow-x-auto", className)} {...props}>
      <table className="w-full border-separate border-spacing-1 text-sm">
        <thead>
          <tr>
            <th scope="col" className="text-left text-xs font-medium text-muted-foreground"><span className="sr-only">Habit</span></th>
            {days.map((d) => <th key={d} scope="col" className="text-center text-[11px] font-medium text-muted-foreground">{d}</th>)}
            <th scope="col" className="text-right text-[11px] font-medium text-muted-foreground">Streak</th>
          </tr>
        </thead>
        <tbody>
          {habits.map((h) => (
            <tr key={h.id}>
              <th scope="row" className="pr-2 text-left font-medium">{h.name}</th>
              {days.map((d, i) => {
                const on = Boolean(state[h.id]?.[i]);
                return (
                  <td key={d} className="text-center">
                    <button type="button" aria-pressed={on} aria-label={`${h.name}, ${d}`} onClick={() => toggle(h.id, i)} className={cn(toggleBase, "w-full", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background")}>
                      <span aria-hidden="true">{on ? "✓" : ""}</span>
                    </button>
                  </td>
                );
              })}
              <td className="pl-2 text-right text-xs tabular-nums text-muted-foreground">{streak(h.id)}d</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
HabitStreakGrid.displayName = "HabitStreakGrid";

export { HabitStreakGrid };
