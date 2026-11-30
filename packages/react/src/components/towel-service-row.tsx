"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Towel hire at the desk. */
export interface TowelServiceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  sizes?: string;
  note?: string;
}

export const TowelServiceRow = React.forwardRef<HTMLDivElement, TowelServiceRowProps>(
  function TowelServiceRow(
    {
      className,
      price = "£1 a visit",
      sizes = "gym size and bath size",
      note = "Fresh from the laundry room behind the desk, swapped out all day.",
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
          <p className="text-sm font-medium text-foreground">Towel hire</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Forgot yours? Hire one, {sizes}.</p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={added}
          onClick={() => setAdded((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            added ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {added ? "Towel on your tab" : "Add a towel to my tab"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {added
            ? "Added. Just give your name at the desk when you arrive."
            : "Bringing your own is always fine too."}
        </p>
      </div>
    );
  }
);

export default TowelServiceRow;
