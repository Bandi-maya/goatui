"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The withdrawn stock sale shelf by the door. */
export interface BookSaleShelfRowProps extends React.HTMLAttributes<HTMLDivElement> {
  prices?: string;
  restocked?: string;
  note?: string;
}

export const BookSaleShelfRow = React.forwardRef<HTMLDivElement, BookSaleShelfRowProps>(
  function BookSaleShelfRow(
    {
      className,
      prices = "paperbacks 50p, hardbacks £1, children's books three for £1",
      restocked = "every Monday morning",
      note = "Money from the sale shelf funds next year's storytime craft supplies.",
      ...props
    },
    ref
  ) {
    const [reminded, setReminded] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The sale shelf</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            Restocked {restocked}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Withdrawn stock looking for a second home: {prices}.</p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={reminded}
          onClick={() => setReminded((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            reminded ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {reminded ? "Monday reminder on" : "Remind me on restock day"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reminded ? "We will nudge you each Monday." : "The shelf lives just inside the main doors."}
        </p>
      </div>
    );
  }
);

export default BookSaleShelfRow;
