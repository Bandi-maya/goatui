"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The list is the business. Watch it move. */
export interface SubscriberGrowthTileProps
  extends React.HTMLAttributes<HTMLDivElement> {
  countLabel?: string;
  deltaLabel?: string;
  goal?: number;
  current?: number;
}

export const SubscriberGrowthTile = React.forwardRef<HTMLDivElement, SubscriberGrowthTileProps>(
  function SubscriberGrowthTile(
    {
      className,
      countLabel = "4,210 subscribers",
      deltaLabel = "+212 this week",
      goal = 5000,
      current = 4210,
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const pct = goal > 0 ? Math.min(100, Math.round((current / goal) * 100)) : 0;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Subscribers</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{countLabel}</p>
        <p className="mt-0.5 text-xs tabular-nums text-success">{deltaLabel}</p>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Goal progress ${pct} percent`}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          {open ? "Hide the counting" : "How is this counted?"}
        </button>
        {open && (
          <p role="status" aria-live="polite" className="mt-2 rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
            {pct}% of the {goal.toLocaleString()} goal. Confirmed subscribers only; unconfirmed do not count.
          </p>
        )}
      </div>
    );
  }
);

export default SubscriberGrowthTile;
