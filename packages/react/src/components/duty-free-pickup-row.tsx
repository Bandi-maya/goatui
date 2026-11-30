"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Duty free you ordered online: collect it after you land. */
export interface DutyFreePickupRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCollect"> {
  orderId?: string;
  itemSummary?: string;
  counterLabel?: string;
  onCollect?: () => void;
}

export const DutyFreePickupRow = React.forwardRef<HTMLDivElement, DutyFreePickupRowProps>(
  function DutyFreePickupRow(
    {
      className,
      orderId = "DF-88213",
      itemSummary = "2 items, paid online",
      counterLabel = "arrivals duty free, belt 2 end",
      onCollect,
      ...props
    },
    ref
  ) {
    const [collected, setCollected] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Duty free pickup</p>
          <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums text-foreground">
            {orderId}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {itemSummary}. Show this code at {counterLabel} with your passport.
        </p>
        {!collected ? (
          <button
            type="button"
            onClick={() => {
              setCollected(true);
              onCollect?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Mark collected
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Collected. Enjoy the trip home.
          </p>
        )}
      </div>
    );
  }
);

export default DutyFreePickupRow;
