"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeriesOrderTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  series?: string;
  book?: string;
  bookNumber?: number;
  totalBooks?: number;
  readUpTo?: number;
}

/** Series order tile: where this book sits in the series and how far you have read. */
export const SeriesOrderTile = React.forwardRef<HTMLDivElement, SeriesOrderTileProps>(function SeriesOrderTile(
  {
    className,
    series = "The Meridian Cycle",
    book = "The Far Meridian",
    bookNumber = 2,
    totalBooks = 5,
    readUpTo = 1,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-xs text-muted-foreground">{series}</p>
      <p className="break-words text-sm font-semibold text-foreground">{book}</p>
      <p className="mt-0.5 break-words text-xs tabular-nums text-muted-foreground">Book {bookNumber} of {totalBooks}</p>
      <ol className="mt-2 flex items-center gap-1" aria-label={`Read up to book ${readUpTo} of ${totalBooks}`}>
        {Array.from({ length: totalBooks }, (_, i) => {
          const n = i + 1;
          return (
            <li key={n} className="flex items-center gap-1">
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-md text-[10px] font-semibold tabular-nums",
                  n <= readUpTo
                    ? "bg-success/15 text-success"
                    : n === bookNumber
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                )}
                aria-hidden="true"
              >
                {n}
              </span>
              {n < totalBooks && <span className="h-px w-1.5 bg-border" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
      <p className="mt-2 break-words text-[11px] text-muted-foreground">
        {readUpTo < bookNumber ? "Read in order for the best experience" : "You are caught up to here"}
      </p>
    </div>
  );
});
