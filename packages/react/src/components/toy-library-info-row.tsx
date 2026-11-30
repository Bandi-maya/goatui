"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The toy library: borrowing toys like books. */
export interface ToyLibraryInfoRowProps extends React.HTMLAttributes<HTMLDivElement> {
  stock?: string;
  terms?: string;
  when?: string;
}

export const ToyLibraryInfoRow = React.forwardRef<HTMLDivElement, ToyLibraryInfoRowProps>(
  function ToyLibraryInfoRow(
    {
      className,
      stock = "puzzles, building sets, musical instruments and big outdoor games",
      terms = "two toys at a time for two weeks, with a £5 yearly family membership",
      when = "open the same hours as the children's library",
      ...props
    },
    ref
  ) {
    const [shown, setShown] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Toy library</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Borrow {stock}.</p>
        <p className="mt-1 text-xs text-muted-foreground">Take {terms}.</p>
        <button
          type="button"
          aria-expanded={shown}
          onClick={() => setShown((v) => !v)}
          className="mt-3 rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {shown ? "Hide how it works" : "How it works"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {shown
            ? "Browse the toy catalogue at the desk, check toys out on your library card, and bring them back clean."
            : "Every toy is cleaned and checked between loans."}
        </p>
      </div>
    );
  }
);

export default ToyLibraryInfoRow;
