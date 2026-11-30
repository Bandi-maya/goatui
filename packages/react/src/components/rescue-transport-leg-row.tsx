"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** One leg of the volunteer relay that moves a pet to its rescue. */
export interface RescueTransportLegRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onVolunteer"> {
  fromLabel?: string;
  toLabel?: string;
  distanceLabel?: string;
  onVolunteer?: () => void;
}

export const RescueTransportLegRow = React.forwardRef<HTMLDivElement, RescueTransportLegRowProps>(
  function RescueTransportLegRow(
    {
      className,
      fromLabel = "Shelter",
      toLabel = "Riverbend Rescue",
      distanceLabel = "42 mi",
      onVolunteer,
      ...props
    },
    ref
  ) {
    const [filled, setFilled] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{fromLabel} to {toLabel}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              filled ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
            )}
          >
            {filled ? "Driver filled" : "Driver needed"}
          </span>
        </div>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{distanceLabel}, crate and paperwork provided.</p>
        {!filled && (
          <button
            type="button"
            onClick={() => {
              setFilled(true);
              onVolunteer?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Drive this leg
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {filled
            ? "Leg filled. Route sheet goes out the night before."
            : "Legs chain together, so one gap stalls the whole run."}
        </p>
      </div>
    );
  }
);

export default RescueTransportLegRow;
