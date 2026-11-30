"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** New arrivals hold for seven days before they meet adopters. */
export interface QuarantineHoldRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRelease"> {
  petName?: string;
  startDay?: number;
  totalDays?: number;
  onRelease?: () => void;
}

export const QuarantineHoldRow = React.forwardRef<HTMLDivElement, QuarantineHoldRowProps>(
  function QuarantineHoldRow(
    {
      className,
      petName = "Sample Cat",
      startDay = 4,
      totalDays = 7,
      onRelease,
      ...props
    },
    ref
  ) {
    const [day, setDay] = React.useState(startDay);
    const [released, setReleased] = React.useState(false);
    const ready = day >= totalDays;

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
          <p className="text-sm font-medium text-foreground">Quarantine, {petName}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
              released ? "bg-success/15 text-success" : ready ? "bg-primary/10 text-primary" : "bg-warning/15 text-warning"
            )}
          >
            {released ? "On the floor" : `Day ${day} of ${totalDays}`}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">Held from the adoption floor until the hold clears.</p>
        <div className="mt-3 flex gap-1.5">
          {!released && !ready && (
            <button
              type="button"
              onClick={() => setDay(day + 1)}
              className="rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
            >
              Mark day passed
            </button>
          )}
          {!released && ready && (
            <button
              type="button"
              onClick={() => {
                setReleased(true);
                onRelease?.();
              }}
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
            >
              Release to floor
            </button>
          )}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {released
            ? "Released. Adopters can meet them now."
            : ready
              ? "Hold is up. Release when the vet signs off."
              : `${totalDays - day} ${totalDays - day === 1 ? "day" : "days"} left in the hold.`}
        </p>
      </div>
    );
  }
);

export default QuarantineHoldRow;
