"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DailyGoalMinutesRingProps extends Base {
  minutes: number;
  goal: number;
}

/** Daily practice goal ring. The minutes are written in the middle. */
export const DailyGoalMinutesRing = React.forwardRef<HTMLDivElement, DailyGoalMinutesRingProps>(({ minutes, goal, className, label, ...props }, ref) => {
  const g = Math.max(1, goal);
  const frac = Math.min(1, Math.max(0, minutes / g));
  const c = 2 * Math.PI * 34;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-[14rem] items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0 -rotate-90" role="img" aria-label={`${minutes} of ${g} minutes`}>
        <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" className="stroke-muted" />
        <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-primary" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} />
      </svg>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Daily goal"}</p>
        <p className="m-0 text-lg font-bold tabular-nums text-foreground">{minutes} / {g} min</p>
        <p className="m-0 text-xs text-muted-foreground">{minutes >= g ? "Goal met" : `${g - minutes} min to go`}</p>
      </div>
    </div>
  );
});
DailyGoalMinutesRing.displayName = "DailyGoalMinutesRing";
