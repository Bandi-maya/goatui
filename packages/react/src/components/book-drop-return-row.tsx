"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Returning after hours: where the book drop is and when it is emptied. */
export interface BookDropReturnRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReturn"> {
  locationLabel?: string;
  emptiedLabel?: string;
  itemsOut?: number;
  onReturn?: (remaining: number) => void;
}

export const BookDropReturnRow = React.forwardRef<HTMLDivElement, BookDropReturnRowProps>(
  function BookDropReturnRow(
    {
      className,
      locationLabel = "by the Sample East branch door",
      emptiedLabel = "daily at 8 AM",
      itemsOut = 2,
      onReturn,
      ...props
    },
    ref
  ) {
    const [remaining, setRemaining] = React.useState(itemsOut);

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
          <p className="text-sm font-medium text-foreground">Book drop</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              remaining === 0 ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
            )}
          >
            {remaining === 0 ? "All back" : `${remaining} out`}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Drop slot {locationLabel}, emptied {emptiedLabel}. Anything in tonight
          counts as returned today.
        </p>
        {remaining > 0 && (
          <button
            type="button"
            onClick={() => {
              const next = remaining - 1;
              setRemaining(next);
              onReturn?.(next);
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Mark one returned
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {remaining === 0 ? "Nothing on your card. Shelf clear." : `${remaining} still on your card.`}
        </p>
      </div>
    );
  }
);

export default BookDropReturnRow;
