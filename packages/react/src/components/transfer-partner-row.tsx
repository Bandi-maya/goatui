"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A rescue partner takes the pet on the next transport run. */
export interface TransferPartnerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  partnerName?: string;
  transportLabel?: string;
  onConfirm?: () => void;
}

export const TransferPartnerRow = React.forwardRef<HTMLDivElement, TransferPartnerRowProps>(
  function TransferPartnerRow(
    {
      className,
      partnerName = "Riverbend Rescue",
      transportLabel = "transport Saturday, 9 AM",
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
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Transfer to {partnerName}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              confirmed ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {confirmed ? "Confirmed" : "Pending"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{transportLabel}.</p>
        {!confirmed && (
          <button
            type="button"
            onClick={() => {
              setConfirmed(true);
              onConfirm?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Confirm the transfer
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {confirmed
            ? "Confirmed. The records travel with the pet."
            : "Partners specialize, so transfers place faster."}
        </p>
      </div>
    );
  }
);

export default TransferPartnerRow;
