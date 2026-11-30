"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pet mince: frozen blocks for the dog. */
export interface CounterPetMinceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const CounterPetMinceRow = React.forwardRef<HTMLDivElement, CounterPetMinceRowProps>(
  function CounterPetMinceRow(
    {
      className,
      note = "minced from the day's trim and sold frozen by the block",
      ...props
    },
    ref
  ) {
    const [added, setAdded] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Pet mince</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            not for the table
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          For the dog, not the table: {note}.
        </p>
        <button
          type="button"
          aria-pressed={added}
          onClick={() => setAdded((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            added ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {added ? "Block added" : "Add a block"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {added
            ? "One frozen block added; it keeps a month in the freezer."
            : "The dog knows the bag before the door closes."}
        </p>
      </div>
    );
  }
);

export default CounterPetMinceRow;
