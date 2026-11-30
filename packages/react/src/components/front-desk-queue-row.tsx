"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Your place in the front desk queue, so you can wait in the lounge instead. */
export interface FrontDeskQueueRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCheckIn"> {
  position?: number;
  waitMinutes?: number;
  onCheckIn?: () => void;
}

export const FrontDeskQueueRow = React.forwardRef<HTMLDivElement, FrontDeskQueueRowProps>(
  function FrontDeskQueueRow(
    { className, position = 3, waitMinutes = 6, onCheckIn, ...props },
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
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Front desk queue</p>
        <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
          {position} {position === 1 ? "party" : "parties"} ahead, about {waitMinutes} min
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Grab a coffee in the lounge; your spot is held.
        </p>
        {!checkedIn ? (
          <button
            type="button"
            onClick={() => {
              setCheckedIn(true);
              onCheckIn?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            I&apos;m here
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            The desk knows you are waiting in the lounge.
          </p>
        )}
      </div>
    );
  }
);

export default FrontDeskQueueRow;
