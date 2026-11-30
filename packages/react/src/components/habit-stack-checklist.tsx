"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StackHabit { id: string; label: string; done?: boolean }

export interface HabitStackChecklistProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** The anchor the stack follows, for example After I pour my coffee. */
  cue: string;
  habits: readonly StackHabit[];
  onHabitToggle?: (id: string, done: boolean) => void;
}

/** A habit stack: one cue followed by habits in order, joined by a line. The first open habit is marked Next, and the header says how many are done. */
const HabitStackChecklist = React.forwardRef<HTMLDivElement, HabitStackChecklistProps>(({ cue, habits, onHabitToggle, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<Record<string, boolean>>(() => Object.fromEntries(habits.map((h) => [h.id, !!h.done])));
  const isDone = (h: StackHabit) => inner[h.id] ?? !!h.done, done = habits.filter(isDone).length, next = habits.find((h) => !isDone(h));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{cue}</p><p className="shrink-0 text-xs tabular-nums text-muted-foreground">{done === habits.length ? "Stack complete" : `${done} of ${habits.length} done`}</p></div>
      <ol className="mt-2">
        {habits.map((h, i) => {
          const d = isDone(h);
          return (
            <li key={h.id} className="relative flex gap-3 pb-2 last:pb-0">
              {i < habits.length - 1 && <span aria-hidden className="absolute left-[13px] top-8 h-[calc(100%-1.5rem)] w-0.5 bg-border" />}
              <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3">
                <input type="checkbox" checked={d} onChange={() => { setInner({ ...inner, [h.id]: !d }); onHabitToggle?.(h.id, !d); }} className="peer sr-only" />
                <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-foreground bg-card peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{d && <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
                <span className={cn("min-w-0 flex-1 text-sm", d ? "text-muted-foreground line-through" : "text-foreground")}>{h.label}</span>
                {next?.id === h.id && <span className="shrink-0 rounded-md border border-foreground px-1.5 text-xs font-semibold text-foreground">Next</span>}
              </label>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
HabitStackChecklist.displayName = "HabitStackChecklist";

export { HabitStackChecklist };
