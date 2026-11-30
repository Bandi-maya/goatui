"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** A whole book club in a bag: copies for everyone plus the discussion guide. */
export interface BookClubKitRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReserve"> {
  kitTitle?: string;
  copiesCount?: number;
  loanWeeks?: number;
  onReserve?: () => void;
}

export const BookClubKitRow = React.forwardRef<HTMLDivElement, BookClubKitRowProps>(
  function BookClubKitRow(
    {
      className,
      kitTitle = "The Salt Line",
      copiesCount = 10,
      loanWeeks = 6,
      onReserve,
      ...props
    },
    ref
  ) {
    const [reserved, setReserved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Book club kit: {kitTitle}</p>
        <dl className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Copies</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{copiesCount}</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Loan</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{loanWeeks} weeks</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">
          Includes the discussion guide and a questions sheet. One member checks
          out the whole kit.
        </p>
        {!reserved ? (
          <button
            type="button"
            onClick={() => {
              setReserved(true);
              onReserve?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Reserve the kit
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Reserved. Pickup notice goes to your club&apos;s organiser.
          </p>
        )}
      </div>
    );
  }
);

export default BookClubKitRow;
