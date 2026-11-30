"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RepairStageTrackerRowProps extends Base {
  /** Stage names in order. */
  stages: string[];
  /** Index of the current stage. */
  current: number;
}

/** Repair stage tracker row. Says Step N of M and the stage name. */
export const RepairStageTrackerRow = React.forwardRef<HTMLDivElement, RepairStageTrackerRowProps>(({ stages, current, className, label, ...props }, ref) => {
  const done = current >= stages.length;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-sm font-semibold text-foreground">{label ?? stages[Math.min(current, stages.length - 1)]}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{done ? "Repair complete" : `Step ${current + 1} of ${stages.length}`}</p>
      <ol className="m-0 mt-2 flex list-none gap-1 p-0" aria-label="Repair stages">
        {stages.map((s, i) => <li key={s} aria-current={i === current ? "step" : undefined} className={cn("h-1.5 flex-1 rounded-full", i < current || done ? "bg-success" : i === current ? "bg-primary" : "bg-muted")}><span className="sr-only">{s}{i < current || done ? ", done" : i === current ? ", current" : ", later"}</span></li>)}
      </ol>
    </div>
  );
});
RepairStageTrackerRow.displayName = "RepairStageTrackerRow";
