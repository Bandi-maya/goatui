"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DailyStudyGoalBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  studiedMinutes?: number;
  goalMinutes?: number;
  blocksLeft?: number;
}

/** Daily study goal bar: minutes studied against today's target. */
export const DailyStudyGoalBar = React.forwardRef<HTMLDivElement, DailyStudyGoalBarProps>(function DailyStudyGoalBar(
  { className, studiedMinutes = 95, goalMinutes = 180, blocksLeft = 2, ...props }, ref
) {
  const pct = goalMinutes > 0 ? Math.min(100, Math.round((studiedMinutes / goalMinutes) * 100)) : 0;
  const met = studiedMinutes >= goalMinutes;
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-foreground">Today's revision</p>
        <p className="text-xs tabular-nums text-muted-foreground">
          <span className={cn("font-semibold", met ? "text-success" : "text-foreground")}>{studiedMinutes}</span>/{goalMinutes} min
          {met && <span className="ml-1.5 font-medium text-success">goal met</span>}
        </p>
      </div>
      <div
        className="mt-1.5 h-2 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={studiedMinutes}
        aria-valuemin={0}
        aria-valuemax={goalMinutes}
        aria-label={`Today's revision: ${studiedMinutes} of ${goalMinutes} minutes`}
      >
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", met ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} />
      </div>
      {!met && <p className="mt-1 text-xs text-muted-foreground">{blocksLeft} blocks left on the plan</p>}
    </div>
  );
});
