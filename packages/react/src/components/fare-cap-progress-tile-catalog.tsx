"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Daily fare cap: once you hit it, the rest of the day is free. */
export interface FareCapProgressTilePropsCatalog
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCharge"> {
  startSpent?: number;
  cap?: number;
  journeyCost?: number;
  onCharge?: (total: number) => void;
}

export const FareCapProgressTileCatalog = React.forwardRef<HTMLDivElement, FareCapProgressTilePropsCatalog>(
  function FareCapProgressTileCatalog(
    {
      className,
      startSpent = 6.4,
      cap = 8.5,
      journeyCost = 1.05,
      onCharge,
      ...props
    },
    ref
  ) {
    const [spent, setSpent] = React.useState(startSpent);
    const pct = Math.min(100, Math.round((spent / cap) * 100));
    const capped = spent >= cap;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Daily fare cap</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
          ${spent.toFixed(2)} <span className="text-sm font-normal text-muted-foreground">of ${cap.toFixed(2)}</span>
        </p>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Fare cap ${pct} percent`}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
        {!capped && (
          <button
            type="button"
            onClick={() => {
              const next = Math.min(cap, spent + journeyCost);
              setSpent(next);
              onCharge?.(next);
            }}
            className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
          >
            Add a ${journeyCost.toFixed(2)} journey
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {capped
            ? "Cap reached. The rest of today is free."
            : `$${(cap - spent).toFixed(2)} until the cap.`}
        </p>
      </div>
    );
  }
);

export default FareCapProgressTileCatalog;
