"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card } from "../lib/status-kit";

export interface HabitDay { id: string; /** Short label such as "Mon". */ label: string; done: boolean }
export interface EcoHabitStreakStripProps {
  habit: string;
  /** Days in order, oldest first; the last one is today. */
  days: readonly HabitDay[];
  /** Called when a day is toggled. If omitted the strip is read-only. */
  onToggle?: (id: string, done: boolean) => void;
  className?: string;
}

/** Habit streak strip. Streak is the run of done days ending today, written in words; days are toggle buttons when editable. */
function EcoHabitStreakStrip({ habit, days, onToggle, className }: EcoHabitStreakStripProps) {
  const [state, setState] = React.useState<Record<string, boolean>>({});
  const done = (d: HabitDay) => state[d.id] ?? d.done;
  let streak = 0;
  for (let i = days.length - 1; i >= 0 && done(days[i]); i--) streak++;
  return (
    <section aria-label={`${habit} streak`} className={cn(card, "w-full max-w-md space-y-3", className)}>
      <header className="flex items-baseline justify-between"><h3 className="text-sm font-semibold text-foreground">{habit}</h3><p role="status" className="text-sm font-medium text-foreground">{streak === 0 ? "No streak yet" : `${streak} day${streak === 1 ? "" : "s"} in a row`}</p></header>
      <div className="overflow-x-auto pb-1"><ul className="grid gap-1" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(3.75rem, 1fr))` }}>
        {days.map((d, i) => {
          const on = done(d); const today = i === days.length - 1;
          const body = (<><span className="block text-xs text-muted-foreground">{d.label}{today ? ", today" : ""}</span><span className="block text-xs font-semibold">{on ? "Done" : "Missed"}</span></>);
          const cls = cn("block min-h-11 w-full rounded-lg border px-1 py-1 text-center", on ? "border-success bg-success/15 text-foreground" : "border-border bg-muted text-muted-foreground");
          return <li key={d.id}>{onToggle ? <button type="button" aria-pressed={on} aria-label={`${d.label}${today ? " (today)" : ""}: ${on ? "done" : "not done"}`} onClick={() => { const n = !on; setState({ ...state, [d.id]: n }); onToggle(d.id, n); }} className={cn(cls, "transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none")}>{body}</button> : <div className={cls}>{body}</div>}</li>;
        })}
      </ul></div>
    </section>
  );
}

export { EcoHabitStreakStrip };
