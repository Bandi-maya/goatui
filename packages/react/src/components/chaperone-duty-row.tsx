"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The museum trip needs two more adults: ride along as a chaperone. */
export interface ChaperoneDutyRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  tripName?: string;
  dateLabel?: string;
  slotsNeeded?: number;
  onChange?: (volunteered: boolean) => void;
}

export const ChaperoneDutyRow = React.forwardRef<HTMLDivElement, ChaperoneDutyRowProps>(
  function ChaperoneDutyRow(
    {
      className,
      tripName = "Grade 3 science museum trip",
      dateLabel = "Friday Dec 5, 9 AM to 2 PM",
      slotsNeeded = 2,
      onChange,
      ...props
    },
    ref
  ) {
    const [volunteered, setVolunteered] = React.useState(false);
    const left = volunteered ? slotsNeeded - 1 : slotsNeeded;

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
          <p className="text-sm font-medium text-foreground">{tripName}</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs tabular-nums",
              left > 0
                ? "bg-warning/10 text-warning"
                : "bg-success/10 text-success"
            )}
          >
            {left > 0 ? `${left} more needed` : "Full crew"}
          </span>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">{dateLabel}</p>
        <button
          type="button"
          aria-pressed={volunteered}
          onClick={() => {
            setVolunteered(!volunteered);
            onChange?.(!volunteered);
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            volunteered
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {volunteered ? "Step back" : "Count me in"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {volunteered
            ? "You're on the list. The teacher emails the details."
            : "Chaperones ride the bus and keep a group of five."}
        </p>
      </div>
    );
  }
);

export default ChaperoneDutyRow;
