"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** The details the airline has on file for you: check them before check-in. */
export interface PassengerDetailsRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  passengerName?: string;
  bookingRef?: string;
  sequenceLabel?: string;
  onConfirm?: () => void;
}

export const PassengerDetailsRow = React.forwardRef<HTMLDivElement, PassengerDetailsRowProps>(
  function PassengerDetailsRow(
    {
      className,
      passengerName = "Sample Traveller",
      bookingRef = "XK7P2Q",
      sequenceLabel = "SEQ 048",
      onConfirm,
      ...props
    },
    ref
  ) {
    const [confirmed, setConfirmed] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">{passengerName}</p>
        <dl className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Booking ref</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{bookingRef}</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Sequence</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{sequenceLabel}</dd>
          </div>
        </dl>
        {!confirmed ? (
          <button
            type="button"
            onClick={() => {
              setConfirmed(true);
              onConfirm?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Details are right
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Confirmed. The name matches the travel document.
          </p>
        )}
      </div>
    );
  }
);

export default PassengerDetailsRow;
