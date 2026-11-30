"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PayoutFeeLine {
  label: string;
  amountLabel: string;
}

/** The next payout: what lands, when, and where. */
export interface PayoutSummaryTileProps
  extends React.HTMLAttributes<HTMLDivElement> {
  amountLabel?: string;
  dateLabel?: string;
  methodLabel?: string;
  fees?: PayoutFeeLine[];
}

export const PayoutSummaryTile = React.forwardRef<HTMLDivElement, PayoutSummaryTileProps>(
  function PayoutSummaryTile(
    {
      className,
      amountLabel = "$1,240.00",
      dateLabel = "arrives Dec 2",
      methodLabel = "Bank account ending 4567",
      fees = [
        { label: "Nightly earnings", amountLabel: "$1,312.00" },
        { label: "Host service fee", amountLabel: "-$72.00" },
      ],
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Next payout</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{amountLabel}</p>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{dateLabel}, to {methodLabel}.</p>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          {open ? "Hide breakdown" : "View breakdown"}
        </button>
        {open && (
          <div className="mt-2 space-y-1 rounded-md bg-muted px-2 py-1.5">
            {fees.map((f) => (
              <div key={f.label} className="flex items-center justify-between text-xs tabular-nums">
                <span className="text-muted-foreground">{f.label}</span>
                <span className="text-foreground">{f.amountLabel}</span>
              </div>
            ))}
          </div>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          Payouts go out the day after check-in.
        </p>
      </div>
    );
  }
);

export default PayoutSummaryTile;
