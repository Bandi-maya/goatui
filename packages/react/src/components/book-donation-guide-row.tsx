"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Donating your books: what we take and where they go. */
export interface BookDonationGuideRowProps extends React.HTMLAttributes<HTMLDivElement> {
  accepted?: string[];
  declined?: string;
  where?: string;
}

const DEFAULT_ACCEPTED = ["Novels in good condition", "Children's picture books", "Recent non-fiction"];

export const BookDonationGuideRow = React.forwardRef<HTMLDivElement, BookDonationGuideRowProps>(
  function BookDonationGuideRow(
    {
      className,
      accepted = DEFAULT_ACCEPTED,
      declined = "We pass on anything damp, mouldy or missing pages.",
      where = "the green bin by the welcome desk, any open hour",
      ...props
    },
    ref
  ) {
    const [planned, setPlanned] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Donating books</p>
        <ul className="mt-2 space-y-1">
          {accepted.map((item) => (
            <li key={item} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">{declined}</p>
        <button
          type="button"
          aria-pressed={planned}
          onClick={() => setPlanned((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            planned ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {planned ? "Donation visit planned" : "Plan a donation visit"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {planned
            ? "Planned. Leave your bag in " + where + "."
            : "Donations go straight onto the shelves or the sale shelf."}
        </p>
      </div>
    );
  }
);

export default BookDonationGuideRow;
