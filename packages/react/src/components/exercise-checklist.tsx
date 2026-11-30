"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckIcon } from "../lib/icons";

export interface ExerciseItem { id: string; title: string; /** Estimated minutes. */ minutes?: number; hint?: string }

export interface ExerciseChecklistProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  exercises: readonly ExerciseItem[];
  done?: readonly string[];
  defaultDone?: readonly string[];
  onDoneChange?: (ids: readonly string[]) => void;
}

/** Practice problems to tick off. Each can reveal a hint, and the header totals how much time is left. */
const ExerciseChecklist = React.forwardRef<HTMLDivElement, ExerciseChecklistProps>(({ exercises, done, defaultDone = [], onDoneChange, className, ...props }, ref) => {
  const [d, setD] = useControllable<readonly string[]>(done, defaultDone, onDoneChange);
  const [hint, setHint] = React.useState<string | null>(null);
  const left = exercises.filter((e) => !d.includes(e.id)).reduce((s, e) => s + (e.minutes ?? 0), 0);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border px-3 py-2"><p className="text-sm font-medium text-foreground">Exercises</p><p aria-live="polite" className="text-xs tabular-nums text-muted-foreground">{d.length} of {exercises.length} done{left > 0 ? ` · ${left} min left` : ""}</p></div>
      <ul className="divide-y divide-border">
        {exercises.map((e) => {
          const on = d.includes(e.id);
          return (
            <li key={e.id} className="px-3 py-1.5">
              <div className="flex items-center gap-3">
                <button type="button" role="checkbox" aria-checked={on} aria-label={e.title} onClick={() => setD(on ? d.filter((x) => x !== e.id) : [...d, e.id])} className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background")}>{on && <CheckIcon className="h-4 w-4" />}</button>
                <span className={cn("flex-1 text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{e.title}</span>
                {e.minutes != null && <span className="text-xs tabular-nums text-muted-foreground">{e.minutes} min</span>}
                {e.hint && <button type="button" aria-expanded={hint === e.id} onClick={() => setHint(hint === e.id ? null : e.id)} className="h-9 rounded-md px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Hint</button>}
              </div>
              {hint === e.id && e.hint && <p className="mb-1 ml-9 rounded-md bg-muted p-2 text-xs text-foreground">{e.hint}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
});
ExerciseChecklist.displayName = "ExerciseChecklist";

export { ExerciseChecklist };
