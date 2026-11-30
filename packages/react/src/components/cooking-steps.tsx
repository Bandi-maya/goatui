"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CookTimer } from "./cook-timer";

export interface CookingStep {
  id: string;
  text: React.ReactNode;
  /** Adds a timer for this step. */
  timerSeconds?: number;
}

export interface CookingStepsProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "children"> {
  steps: readonly CookingStep[];
  /** Ids of finished steps. */
  completed?: readonly string[];
  defaultCompleted?: readonly string[];
  onCompletedChange?: (ids: string[]) => void;
}

/** Numbered method. Each step can be marked done and can carry its own timer. The first unfinished step is marked current. */
const CookingSteps = React.forwardRef<HTMLOListElement, CookingStepsProps>(({ steps, completed, defaultCompleted = [], onCompletedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<readonly string[]>(defaultCompleted);
  const done = completed ?? inner;
  const current = steps.find((s) => !done.includes(s.id))?.id;
  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    if (completed === undefined) setInner(next);
    onCompletedChange?.([...next]);
  };
  return (
    <ol ref={ref} className={cn("space-y-3", className)} {...props}>
      {steps.map((s, i) => {
        const isDone = done.includes(s.id);
        return (
          <li key={s.id} aria-current={s.id === current ? "step" : undefined} className={cn("flex gap-3 rounded-xl border p-3", s.id === current ? "border-primary/50 bg-primary/5" : "border-border")}>
            <button type="button" role="checkbox" aria-checked={isDone} aria-label={`Step ${i + 1} done`} onClick={() => toggle(s.id)} className={cn("flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full border text-xs font-semibold tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isDone ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground")}>
              {isDone ? "✓" : i + 1}
            </button>
            <div className="min-w-0 flex-1 space-y-2">
              <div className={cn("text-sm", isDone && "text-muted-foreground line-through")}>{s.text}</div>
              {s.timerSeconds ? <CookTimer seconds={s.timerSeconds} label={`Step ${i + 1} timer`} /> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
});
CookingSteps.displayName = "CookingSteps";

export { CookingSteps };
