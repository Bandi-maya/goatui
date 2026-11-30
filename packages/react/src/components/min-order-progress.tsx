"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MinOrderProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Current cart value. */
  current?: number;
  /** Minimum for ordering (or free delivery). */
  minimum?: number;
  /** Currency symbol. */
  currencySymbol?: string;
  /** What the minimum unlocks, e.g. "free delivery" or "checkout". */
  goalLabel?: string;
}

/** Minimum order progress bar: how much more to add to reach the minimum. */
export const MinOrderProgress = React.forwardRef<HTMLDivElement, MinOrderProgressProps>(function MinOrderProgress(
  { className, current = 0, minimum = 0, currencySymbol = "$", goalLabel = "the minimum order", ...props }, ref
) {
  const pct = minimum > 0 ? Math.min(current / minimum, 1) : 1;
  const reached = current >= minimum && minimum > 0;
  const left = Math.max(0, Math.round((minimum - current) * 100) / 100);
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <p className="text-xs text-muted-foreground">
        {reached ? (
          <span className="font-medium text-success">Minimum reached{goalLabel ? `, ${goalLabel} unlocked` : ""}</span>
        ) : (
          <>
            Add <span className="font-semibold tabular-nums text-foreground">{currencySymbol}{left.toFixed(2)}</span> more for {goalLabel}
          </>
        )}
      </p>
      <div role="progressbar" aria-label={`Progress to ${goalLabel}`} aria-valuenow={Math.round(pct * 100)} aria-valuemin={0} aria-valuemax={100} className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          aria-hidden="true"
          style={{ width: `${pct * 100}%` }}
          className={cn("h-full rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none", reached ? "bg-success" : "bg-primary")}
        />
      </div>
    </div>
  );
});
