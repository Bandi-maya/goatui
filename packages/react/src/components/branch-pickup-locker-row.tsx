"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Your hold is in a locker: compartment, code and when it expires. */
export interface BranchPickupLockerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCollect"> {
  branchName?: string;
  lockerLabel?: string;
  codeLabel?: string;
  expiresLabel?: string;
  onCollect?: () => void;
}

export const BranchPickupLockerRow = React.forwardRef<HTMLDivElement, BranchPickupLockerRowProps>(
  function BranchPickupLockerRow(
    {
      className,
      branchName = "Sample East branch",
      lockerLabel = "Locker B4",
      codeLabel = "730 215",
      expiresLabel = "Thursday 9 PM",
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
          <p className="text-sm font-medium text-foreground">{branchName}</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
            Ready for pickup
          </span>
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Compartment</dt>
            <dd className="text-sm font-semibold text-foreground">{lockerLabel}</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Code</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{codeLabel}</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">
          Lockers are outside, open 24 h. Held until {expiresLabel}.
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
            Collected from {lockerLabel}. Enjoy the book.
          </p>
        )}
      </div>
    );
  }
);

export default BranchPickupLockerRow;
