"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** One of this week's new books. */
export interface NewArrival {
  id: string;
  title: string;
  author: string;
  tag: string;
}

/** Fresh on the shelf this week; place a hold before someone else does. */
export interface NewArrivalsRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onHold"> {
  arrivals?: NewArrival[];
  onHold?: (id: string) => void;
}

const DEFAULT_ARRIVALS: NewArrival[] = [
  { id: "tide", title: "The Salt Line", author: "Sample Author", tag: "Fiction" },
  { id: "monsoon", title: "Monsoon Gardens", author: "Sample Author", tag: "Nature" },
  { id: "ledger", title: "A Brief History of Ledgers", author: "Sample Author", tag: "History" },
];

export const NewArrivalsRow = React.forwardRef<HTMLDivElement, NewArrivalsRowProps>(
  function NewArrivalsRow(
    { className, arrivals = DEFAULT_ARRIVALS, onHold, ...props },
    ref
  ) {
    const [held, setHeld] = React.useState<string[]>([]);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">New this week</p>
        <div className="mt-2 space-y-1.5">
          {arrivals.map((book) => {
            const isHeld = held.includes(book.id);
            return (
              <div key={book.id} className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">{book.title}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {book.author} · {book.tag}
                  </p>
                </div>
                <button
                  type="button"
                  aria-pressed={isHeld}
                  onClick={() => {
                    setHeld(isHeld ? held.filter((h) => h !== book.id) : [...held, book.id]);
                    onHold?.(book.id);
                  }}
                  className={cn(
                    "shrink-0 rounded-md px-2 py-1 text-[11px] font-medium",
                    isHeld
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-transparent text-foreground"
                  )}
                >
                  {isHeld ? "Held" : "Place hold"}
                </button>
              </div>
            );
          })}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {held.length === 0
            ? "Tap place hold to grab one."
            : `${held.length} ${held.length === 1 ? "hold" : "holds"} placed; pickup notice comes by email.`}
        </p>
      </div>
    );
  }
);

export default NewArrivalsRow;
