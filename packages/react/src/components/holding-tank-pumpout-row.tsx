"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The holding tank fills whether you think about it or not. */
export interface HoldingTankPumpoutRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPumpout"> {
  tankPercent?: number;
  pumpoutLabel?: string;
  onPumpout?: () => void;
}

export const HoldingTankPumpoutRow = React.forwardRef<HTMLDivElement, HoldingTankPumpoutRowProps>(
  function HoldingTankPumpoutRow(
    {
      className,
      tankPercent = 65,
      pumpoutLabel = "pump-out boat comes Wednesdays",
      onPumpout,
      ...props
    },
    ref
  ) {
    const [done, setDone] = React.useState(false);
    const pct = done ? 5 : tankPercent;
    const high = pct >= 60;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Holding tank</p>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{pct}% full</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Holding tank ${pct} percent full`}
          className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn("h-full rounded-full transition-all", high ? "bg-warning" : "bg-success")}
            style={{ width: `${Math.max(pct, 2)}%` }}
          />
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {done ? "Pumped out; see you next week." : `${pumpoutLabel}.`}
        </p>
        <button
          type="button"
          onClick={() => {
            setDone(true);
            onPumpout?.();
          }}
          disabled={done}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {done ? "Pumped out" : "Log a pump-out"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done ? "Logged in the boat record." : "Never overboard in the harbour, ever."}
        </p>
      </div>
    );
  }
);

export default HoldingTankPumpoutRow;
