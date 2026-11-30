"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Set the do-not-disturb sign on a schedule, not by the door handle. */
export interface DoNotDisturbScheduleRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  fromLabel?: string;
  toLabel?: string;
  defaultOn?: boolean;
  onChange?: (on: boolean) => void;
}

export const DoNotDisturbScheduleRow = React.forwardRef<HTMLDivElement, DoNotDisturbScheduleRowProps>(
  function DoNotDisturbScheduleRow(
    {
      className,
      fromLabel = "10 PM",
      toLabel = "8 AM",
      defaultOn = false,
      onChange,
      ...props
    },
    ref
  ) {
    const [on, setOn] = React.useState(defaultOn);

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
          <p className="text-sm font-medium text-foreground">Do not disturb</p>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label="Do not disturb schedule"
            onClick={() => {
              setOn(!on);
              onChange?.(!on);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              on ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                on ? "translate-x-4.5 left-0.5" : "left-0.5"
              )}
            />
          </button>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          Every night, {fromLabel} to {toLabel}.
        </p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {on
            ? `The sign shows itself from ${fromLabel} to ${toLabel}.`
            : "No schedule; use the door sign."}
        </p>
      </div>
    );
  }
);

export default DoNotDisturbScheduleRow;
