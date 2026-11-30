"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** CO2 bubble rate for the planted tank. */
export interface TankCO2BubbleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  rates?: string[];
  /** Pre-picked rate for demos; null starts unpicked. */
  initialRate?: string | null;
}

export const TankCO2BubbleRow = React.forwardRef<HTMLDivElement, TankCO2BubbleRowProps>(
  function TankCO2BubbleRow(
    {
      className,
      rates = ["1 bubble a second", "2 bubbles a second", "Off at night"],
      initialRate = "1 bubble a second",
      ...props
    },
    ref
  ) {
    const [rate, setRate] = React.useState<string | null>(initialRate);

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
          <p className="text-sm font-medium text-foreground">CO2</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            planted tanks
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Counted at the bubble counter, on a timer with the lights.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {rates.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={rate === r}
              onClick={() => setRate(r)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                rate === r ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {r}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {rate !== null
            ? rate + ": the drop checker stays lime green."
            : "Pick a rate; the drop checker tells the truth."}
        </p>
      </div>
    );
  }
);

export default TankCO2BubbleRow;
