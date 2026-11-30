"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "../lib/icons";

/** Compact chip: position and week-over-week movement. */
export interface StandingsMovementChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  team?: string;
  position?: number;
  delta?: number;
}

export const StandingsMovementChip = React.forwardRef<HTMLSpanElement, StandingsMovementChipProps>(
  function StandingsMovementChip(
    { className, team = "Mumbai City", position = 2, delta = 3, ...props },
    ref
  ) {
    const up = delta > 0;
    const flat = delta === 0;
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs",
          flat
            ? "border-border text-muted-foreground"
            : up
              ? "border-success bg-success/10 text-success"
              : "border-destructive bg-destructive/10 text-destructive",
          className
        )}
        {...props}
      >
        <span className="font-medium text-foreground">{team}</span>
        <span className="tabular-nums">#{position}</span>
        <span className="inline-flex items-center gap-0.5 font-semibold tabular-nums">
          {flat ? (
            <MinusIcon className="h-3 w-3" aria-hidden="true" />
          ) : up ? (
            <ArrowUpIcon className="h-3 w-3" aria-hidden="true" />
          ) : (
            <ArrowDownIcon className="h-3 w-3" aria-hidden="true" />
          )}
          {flat ? "0" : Math.abs(delta)}
        </span>
      </span>
    );
  }
);

export default StandingsMovementChip;
