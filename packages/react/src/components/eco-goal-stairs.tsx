"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EcoGoalStairsProps extends React.HTMLAttributes<HTMLDivElement> {
  goal: string;
  /** Steps reached. */
  reached: number;
  /** Total steps. */
  steps: number;
  /** Text for the next step, for example Cut 10 kWh a week. */
  next?: string;
}

/** An eco goal drawn as a staircase. Each step is a taller block, reached steps are solid, the next step is dashed, and the count and the next step are written under it. Complete says Goal reached. */
const EcoGoalStairs = React.forwardRef<HTMLDivElement, EcoGoalStairsProps>(({ goal, reached, steps, next, className, ...props }, ref) => {
  const r = Math.max(0, Math.min(steps, reached)), done = r >= steps;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", done && "border-2 border-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{goal}</p><p className="shrink-0 text-sm tabular-nums text-foreground"><span className="font-semibold">{r}</span> of {steps}</p></div>
      <ol role="img" aria-label={`${r} of ${steps} steps reached`} className="mt-3 flex h-16 items-end gap-1">{Array.from({ length: steps }, (_, i) => (
        <li key={i} className={cn("flex-1 rounded-t-[3px] border-2 border-foreground", i < r ? "bg-foreground" : i === r ? "border-dashed bg-transparent" : "border-border bg-transparent")} style={{ height: `${25 + (i / Math.max(steps - 1, 1)) * 75}%` }} />
      ))}</ol>
      <p className="mt-2 text-xs text-muted-foreground">{done ? <span className="font-semibold text-foreground">Goal reached.</span> : next ? <>Next step: <span className="font-semibold text-foreground">{next}</span></> : `${steps - r} steps to go.`}</p>
    </div>
  );
});
EcoGoalStairs.displayName = "EcoGoalStairs";

export { EcoGoalStairs };
