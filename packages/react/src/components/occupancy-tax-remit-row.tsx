"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Lodging tax collected from guests, waiting to be remitted. */
export interface OccupancyTaxRemitRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRemit"> {
  amountLabel?: string;
  quarterLabel?: string;
  dueLabel?: string;
  onRemit?: () => void;
}

export const OccupancyTaxRemitRow = React.forwardRef<HTMLDivElement, OccupancyTaxRemitRowProps>(
  function OccupancyTaxRemitRow(
    {
      className,
      amountLabel = "$312.40",
      quarterLabel = "collected this quarter",
      dueLabel = "remit by Jan 15",
      onRemit,
      ...props
    },
    ref
  ) {
    const [remitted, setRemitted] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Lodging tax</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              remitted ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
            )}
          >
            {remitted ? "Remitted" : "Due"}
          </span>
        </div>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
          {amountLabel} {quarterLabel}, {dueLabel}.
        </p>
        {!remitted && (
          <button
            type="button"
            onClick={() => {
              setRemitted(true);
              onRemit?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Mark as remitted
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {remitted
            ? "Remitted. The receipt is saved with the quarter."
            : "Late remits add a penalty, so do not sit on it."}
        </p>
      </div>
    );
  }
);

export default OccupancyTaxRemitRow;
