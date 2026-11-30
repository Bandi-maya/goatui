"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, toggleBase, useControllable } from "../lib/health-utils";

export interface TrackedExercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight?: string;
}

export interface SetTrackerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  title?: string;
  exercises: readonly TrackedExercise[];
  /** Completed set count per exercise id. */
  completed?: Record<string, number>;
  defaultCompleted?: Record<string, number>;
  onCompletedChange?: (completed: Record<string, number>) => void;
}

/** A workout set tracker. Tap set n to mark sets 1 to n done. Tap the last done set to step back. */
const SetTracker = React.forwardRef<HTMLDivElement, SetTrackerProps>(({ title = "Today's workout", exercises, completed, defaultCompleted = {}, onCompletedChange, className, ...props }, ref) => {
  const [done, setDone] = useControllable(completed, defaultCompleted, onCompletedChange);
  const total = exercises.reduce((a, e) => a + e.sets, 0);
  const finished = exercises.reduce((a, e) => a + Math.min(done[e.id] ?? 0, e.sets), 0);
  return (
    <div ref={ref} role="group" aria-label={title} className={cn(cardShell, "max-w-[400px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">{title}</strong>
        <span role="status" className="text-xs tabular-nums text-muted-foreground">{finished} of {total} sets</span>
      </div>
      <ul className="mt-3 space-y-3">
        {exercises.map((e) => {
          const n = done[e.id] ?? 0;
          return (
            <li key={e.id}>
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium">{e.name}</span>
                <span className="text-xs text-muted-foreground">{e.reps} reps{e.weight ? ` · ${e.weight}` : ""}</span>
              </div>
              <div className="mt-1 flex flex-wrap gap-2">
                {Array.from({ length: e.sets }, (_, i) => {
                  const on = i < n;
                  return (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={on}
                      aria-label={`${e.name} set ${i + 1}`}
                      onClick={() => setDone({ ...done, [e.id]: n === i + 1 ? i : i + 1 })}
                      className={cn(toggleBase, "w-11", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground")}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
SetTracker.displayName = "SetTracker";

export { SetTracker };
