"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface WorkloadCapacityBarProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  /** Allocated hours in the sprint. */
  allocated?: number;
  /** Available hours in the sprint. */
  capacity?: number;
}

const toneFor = (pct: number) =>
  pct > 100 ? "bg-destructive" : pct >= 85 ? "bg-warning" : "bg-success";

/** Workload capacity bar per person: allocated vs available hours with over-capacity flag. */
export const WorkloadCapacityBar = React.forwardRef<HTMLDivElement, WorkloadCapacityBarProps>(function WorkloadCapacityBar(
  { className, name = "Priya Rao", allocated = 34, capacity = 40, ...props }, ref
) {
  const pct = capacity > 0 ? Math.round((allocated / capacity) * 100) : 0;
  const width = Math.min(100, pct);
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3", className)} {...props}>
      <InitialsAvatar name={name} size={26} className="grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-foreground" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="min-w-0 break-words text-sm font-medium text-foreground">{name}</span>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {allocated}h / {capacity}h
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={capacity}
          aria-valuenow={allocated}
          aria-label={`${name} workload: ${pct}% allocated`}
          className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted"
        >
          <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", toneFor(pct))} style={{ width: `${width}%` }} />
        </div>
      </div>
      <span className={cn("w-12 shrink-0 text-right text-xs font-medium tabular-nums", pct > 100 ? "text-destructive" : "text-muted-foreground")}>
        {pct}%
      </span>
    </div>
  );
});
