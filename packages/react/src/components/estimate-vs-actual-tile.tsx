"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EstimateVsActualTileProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  estimated?: number;
  actual?: number;
  unit?: string;
}

/** Estimate vs actual tile: paired bars with variance. */
export const EstimateVsActualTile = React.forwardRef<HTMLDivElement, EstimateVsActualTileProps>(function EstimateVsActualTile(
  { className, label = "Checkout refactor", estimated = 40, actual = 52, unit = "h", ...props }, ref
) {
  const max = Math.max(estimated, actual, 1);
  const variance = estimated > 0 ? Math.round(((actual - estimated) / estimated) * 100) : 0;
  const over = actual > estimated;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{label}</p>
        <span className={cn("shrink-0 text-xs font-semibold tabular-nums", over ? "text-destructive" : "text-success")}>
          {variance > 0 ? "+" : ""}{variance}%
        </span>
      </div>
      <div className="mt-3 space-y-2">
        <div>
          <div className="flex justify-between text-[11px] text-muted-foreground">
            <span>Estimated</span>
            <span className="tabular-nums">{estimated}{unit}</span>
          </div>
          <div className="mt-0.5 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-muted-foreground/50" style={{ width: `${(estimated / max) * 100}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[11px] text-muted-foreground">
            <span>Actual</span>
            <span className="tabular-nums">{actual}{unit}</span>
          </div>
          <div className="mt-0.5 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", over ? "bg-destructive" : "bg-success")} style={{ width: `${(actual / max) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
});
