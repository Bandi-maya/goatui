"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Borrow a museum pass with your library card: free entry for the family. */
export interface MuseumPassLoanRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClaim"> {
  museumName?: string;
  admitsLabel?: string;
  dateLabel?: string;
  onClaim?: () => void;
}

export const MuseumPassLoanRow = React.forwardRef<HTMLDivElement, MuseumPassLoanRowProps>(
  function MuseumPassLoanRow(
    {
      className,
      museumName = "Sample City Museum",
      admitsLabel = "2 adults + 3 kids",
      dateLabel = "Saturday Dec 20",
      onClaim,
      ...props
    },
    ref
  ) {
    const [claimed, setClaimed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Museum pass</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
            1 left this week
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {museumName}, {dateLabel}. Admits {admitsLabel}.
        </p>
        {!claimed ? (
          <button
            type="button"
            onClick={() => {
              setClaimed(true);
              onClaim?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Claim the pass
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Claimed. Print it at home or show the email at the door.
          </p>
        )}
      </div>
    );
  }
);

export default MuseumPassLoanRow;
