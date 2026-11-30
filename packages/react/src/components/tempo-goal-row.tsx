"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TempoGoalRowProps extends Base {
  piece: string;
  /** Current clean tempo in BPM. */
  current: number;
  /** Goal tempo in BPM. */
  goal: number;
}

/** Tempo goal row: current clean tempo against the goal, in words. */
export const TempoGoalRow = React.forwardRef<HTMLDivElement, TempoGoalRowProps>(({ piece, current, goal, className, label, ...props }, ref) => {
  const g = Math.max(1, goal);
  const met = current >= g;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-baseline gap-2">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? piece}</p>
        <p className="m-0 shrink-0 text-xs tabular-nums text-muted-foreground">{current} of {g} BPM</p>
      </div>
      <div role="progressbar" aria-label={`${piece} tempo`} aria-valuemin={0} aria-valuemax={g} aria-valuenow={Math.min(g, current)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, Math.max(0, (current / g) * 100))}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{met ? "Goal tempo reached" : `${g - current} BPM to go`}</p>
    </div>
  );
});
TempoGoalRow.displayName = "TempoGoalRow";
