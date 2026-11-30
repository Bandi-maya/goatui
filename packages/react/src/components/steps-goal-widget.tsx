"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StepsGoalWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: number;
  goal: number;
  /** Active minutes today. */
  activeMinutes: number;
  /** Distance in km. */
  distanceKm: number;
}

/** A steps widget. Step count in large type, a goal bar broken into ten cells, a sentence on how far to the goal, and two small stats for active minutes and distance. Reaching the goal changes the sentence to Goal reached and adds a tick. */
const StepsGoalWidget = React.forwardRef<HTMLDivElement, StepsGoalWidgetProps>(({ steps, goal, activeMinutes, distanceKm, className, ...props }, ref) => {
  const done = steps >= goal, cells = Math.min(10, Math.floor((steps / Math.max(goal, 1)) * 10));
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Steps</p>
      <p className="text-3xl font-semibold tabular-nums text-foreground">{steps.toLocaleString("en-US")}</p>
      <div role="img" aria-label={`${cells} of 10 cells toward the goal`} className="mt-1.5 flex gap-0.5">{Array.from({ length: 10 }, (_, i) => <span key={i} className={cn("h-3 flex-1 rounded-sm border border-foreground", i < cells && "bg-foreground")} />)}</div>
      <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-foreground">{done && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{done ? "Goal reached" : `${(goal - steps).toLocaleString("en-US")} to your ${goal.toLocaleString("en-US")} goal`}</p>
      <dl className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-2 text-sm"><div><dt className="text-xs text-muted-foreground">Active</dt><dd className="font-semibold tabular-nums text-foreground">{activeMinutes} min</dd></div><div><dt className="text-xs text-muted-foreground">Distance</dt><dd className="font-semibold tabular-nums text-foreground">{distanceKm} km</dd></div></dl>
    </div>
  );
});
StepsGoalWidget.displayName = "StepsGoalWidget";

export { StepsGoalWidget };
