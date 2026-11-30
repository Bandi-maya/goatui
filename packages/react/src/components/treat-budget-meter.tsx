"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TreatBudgetMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAdd"> {
  petName?: string;
  /** Treats given today. */
  given?: number;
  /** Daily treat allowance. */
  allowance?: number;
  onGiveTreat?: () => void;
}

/** Treat budget meter: treats given vs the daily allowance. */
export const TreatBudgetMeter = React.forwardRef<HTMLDivElement, TreatBudgetMeterProps>(function TreatBudgetMeter(
  { className, petName = "Bruno", given = 3, allowance = 5, onGiveTreat, ...props }, ref
) {
  const pct = allowance > 0 ? Math.min(100, Math.round((given / allowance) * 100)) : 0;
  const left = Math.max(0, allowance - given);
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">Treats · {petName}</p>
        <span className={cn("shrink-0 text-xs font-medium tabular-nums", left === 0 ? "text-destructive" : "text-muted-foreground")}>
          {left} left today
        </span>
      </div>
      <div className="mt-2.5 flex gap-1" role="img" aria-label={`${given} of ${allowance} treats given`}>
        {Array.from({ length: allowance }).map((_, i) => (
          <span key={i} className={cn("h-2.5 flex-1 rounded-full", i < given ? "bg-warning" : "bg-muted")} />
        ))}
      </div>
      {onGiveTreat && (
        <button
          type="button"
          onClick={onGiveTreat}
          disabled={left === 0}
          className="mt-3 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors enabled:hover:bg-muted disabled:opacity-50"
        >
          Give a treat
        </button>
      )}
    </div>
  );
});
