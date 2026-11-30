"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TrashIcon } from "../lib/icons";

/** One pickup for everything that should not make the move. */
export interface JunkHaulRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSchedule"> {
  itemCount?: number;
  pickupLabel?: string;
  tipLabel?: string;
  onSchedule?: () => void;
}

export const JunkHaulRow = React.forwardRef<HTMLDivElement, JunkHaulRowProps>(
  function JunkHaulRow(
    {
      className,
      itemCount = 14,
      pickupLabel = "29 Dec, 10 AM - 1 PM",
      tipLabel = "Usable furniture goes to donation, not scrap",
      onSchedule,
      ...props
    },
    ref
  ) {
    const [scheduled, setScheduled] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-start gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <TrashIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">
            Haul away <span className="tabular-nums">{itemCount}</span> things you are not taking
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {scheduled ? (
              <span className="text-success" role="status">Pickup booked, {pickupLabel}.</span>
            ) : (
              <>Next pickup window {pickupLabel}. {tipLabel}.</>
            )}
          </p>
        </div>
        {scheduled ? null : (
          <button
            type="button"
            onClick={() => {
              setScheduled(true);
              onSchedule?.();
            }}
            className="shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Book pickup
          </button>
        )}
      </div>
    );
  }
);

export default JunkHaulRow;
