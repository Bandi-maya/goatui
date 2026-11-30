"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A sports day race: which heat and lane, with a check-in at the start line. */
export interface SportsDayEventHeatRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCheckIn"> {
  eventName?: string;
  heat?: number;
  heatCount?: number;
  lane?: number;
  startTime?: string;
  onCheckIn?: () => void;
}

export const SportsDayEventHeatRow = React.forwardRef<HTMLDivElement, SportsDayEventHeatRowProps>(
  function SportsDayEventHeatRow(
    {
      className,
      eventName = "100m sprint",
      heat = 2,
      heatCount = 4,
      lane = 5,
      startTime = "11:20",
      onCheckIn,
      ...props
    },
    ref
  ) {
    const [checkedIn, setCheckedIn] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{eventName}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              checkedIn ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {checkedIn ? "Checked in" : "Due " + startTime}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs text-muted-foreground">Heat</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">
              {heat} of {heatCount}
            </p>
          </div>
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs text-muted-foreground">Lane</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">{lane}</p>
          </div>
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs text-muted-foreground">Start</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">{startTime}</p>
          </div>
        </div>
        {!checkedIn && (
          <button
            type="button"
            onClick={() => {
              setCheckedIn(true);
              onCheckIn?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Check in at the start line
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checkedIn
            ? "Checked in. Warm up and listen for the whistle."
            : "Be at the start line five minutes before your heat."}
        </p>
      </div>
    );
  }
);

export default SportsDayEventHeatRow;
