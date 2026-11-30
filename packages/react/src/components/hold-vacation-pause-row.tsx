"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Going away? Freeze your holds so you keep your place in line. */
export interface HoldVacationPauseRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  fromLabel?: string;
  toLabel?: string;
  holdsCount?: number;
  onChange?: (paused: boolean) => void;
}

export const HoldVacationPauseRow = React.forwardRef<HTMLDivElement, HoldVacationPauseRowProps>(
  function HoldVacationPauseRow(
    {
      className,
      fromLabel = "Dec 24",
      toLabel = "Jan 2",
      holdsCount = 3,
      onChange,
      ...props
    },
    ref
  ) {
    const [paused, setPaused] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Pause my holds</p>
          <button
            type="button"
            role="switch"
            aria-checked={paused}
            aria-label="Pause holds for vacation"
            onClick={() => {
              setPaused(!paused);
              onChange?.(!paused);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              paused ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                paused && "translate-x-4"
              )}
            />
          </button>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          {fromLabel} to {toLabel}, {holdsCount} active {holdsCount === 1 ? "hold" : "holds"}.
        </p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {paused
            ? `Frozen until ${toLabel}. Your queue spots stay yours.`
            : "Holds keep moving while you are away."}
        </p>
      </div>
    );
  }
);

export default HoldVacationPauseRow;
