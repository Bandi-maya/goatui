"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How the seedlings get their water. */
export interface SproutWateringRowProps extends React.HTMLAttributes<HTMLDivElement> {
  ways?: string[];
  /** Pre-picked way for demos; null starts unpicked. */
  initialWay?: string | null;
}

export const SproutWateringRow = React.forwardRef<HTMLDivElement, SproutWateringRowProps>(
  function SproutWateringRow(
    {
      className,
      ways = ["Fine rose", "From below", "Mist the leaves"],
      initialWay = "From below",
      ...props
    },
    ref
  ) {
    const [way, setWay] = React.useState<string | null>(initialWay);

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
          <p className="text-sm font-medium text-foreground">Watering</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            morning is best
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Water in the morning so the foliage dries before night.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ways.map((w) => (
            <button
              key={w}
              type="button"
              aria-pressed={way === w}
              onClick={() => setWay(w)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                way === w ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {w}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {way !== null
            ? way + ": " + (way === "Fine rose" ? "gentle on the new loops, no flattening." : way === "From below" ? "the trays sit in an inch for ten minutes." : "just the leaves, just in sun.")
            : "Pick how the trays get their drink."}
        </p>
      </div>
    );
  }
);

export default SproutWateringRow;
