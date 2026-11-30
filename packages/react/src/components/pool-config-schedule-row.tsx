"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

/** When the pool changes between 50m lanes and 25m. */
export interface PoolConfigScheduleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  pool?: string;
  current?: string;
  next?: string;
  changesAt?: string;
}

export const PoolConfigScheduleRow = React.forwardRef<HTMLDivElement, PoolConfigScheduleRowProps>(
  function PoolConfigScheduleRow(
    {
      className,
      pool = "Main pool",
      current = "50m lanes, four across",
      next = "25m lanes, eight across",
      changesAt = "4:00 PM every weekday",
      ...props
    },
    ref
  ) {
    const [showWhy, setShowWhy] = React.useState(false);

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
          <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <RefreshIcon className="h-4 w-4 text-primary" aria-hidden />
            {pool} layout
          </p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {changesAt}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs text-muted-foreground">Now</p>
            <p className="text-xs font-medium text-foreground">{current}</p>
          </div>
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs text-muted-foreground">Later</p>
            <p className="text-xs font-medium text-foreground">{next}</p>
          </div>
        </div>
        <button
          type="button"
          aria-expanded={showWhy}
          onClick={() => setShowWhy((v) => !v)}
          className="mt-3 w-full rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {showWhy ? "Hide the detail" : "Why does it change?"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {showWhy
            ? "The boom moves across and the ropes are re-run. It takes about fifteen minutes, and the small pool stays open throughout."
            : "Lane ropes move once a day so lane swimmers and families each get the best of the pool."}
        </p>
      </div>
    );
  }
);

export default PoolConfigScheduleRow;
