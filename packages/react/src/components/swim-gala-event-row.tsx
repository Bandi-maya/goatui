"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

/** A swim gala entry with a personal best and a goal time. */
export interface SwimGalaEventRowProps extends React.HTMLAttributes<HTMLDivElement> {
  swimmer?: string;
  stroke?: string;
  distance?: string;
  pbSeconds?: number;
}

export const SwimGalaEventRow = React.forwardRef<HTMLDivElement, SwimGalaEventRowProps>(
  function SwimGalaEventRow(
    {
      className,
      swimmer = "Anaya P.",
      stroke = "Freestyle",
      distance = "50m",
      pbSeconds = 41.8,
      ...props
    },
    ref
  ) {
    const [goal, setGoal] = React.useState(pbSeconds - 0.5);
    const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
    const beats = goal < pbSeconds;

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
          <p className="text-sm font-medium text-foreground">
            {distance} {stroke}
          </p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              beats ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {beats ? "PB chase" : "Steady swim"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{swimmer}</p>
        <div className="mt-2 flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
          <span className="text-muted-foreground">Personal best</span>
          <span className="font-semibold tabular-nums text-foreground">{fmt(pbSeconds)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">Goal time</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Faster goal"
              onClick={() => setGoal((g) => Math.round((g - 0.5) * 10) / 10)}
              className="rounded-md border border-border bg-card p-1.5 text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
            >
              <MinusIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
            <span className="min-w-14 text-center text-sm font-semibold tabular-nums text-foreground">
              {fmt(goal)}
            </span>
            <button
              type="button"
              aria-label="Slower goal"
              onClick={() => setGoal((g) => Math.round((g + 0.5) * 10) / 10)}
              className="rounded-md border border-border bg-card p-1.5 text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
            >
              <PlusIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {beats
            ? `Goal is ${(pbSeconds - goal).toFixed(1)}s under the PB. Lane card updated.`
            : "Goal is at or above the PB. Pick a faster time to chase it."}
        </p>
      </div>
    );
  }
);

export default SwimGalaEventRow;
