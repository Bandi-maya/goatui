"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Bonded pairs leave together or not at all. */
export interface BondedPairAdoptionRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onStart"> {
  firstName?: string;
  secondName?: string;
  onStart?: () => void;
}

export const BondedPairAdoptionRow = React.forwardRef<HTMLDivElement, BondedPairAdoptionRowProps>(
  function BondedPairAdoptionRow(
    {
      className,
      firstName = "Sample Cat",
      secondName = "Sample Kitten",
      onStart,
      ...props
    },
    ref
  ) {
    const [started, setStarted] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{firstName} + {secondName}</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">Bonded pair</span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">One application covers both. They are not listed separately.</p>
        {!started && (
          <button
            type="button"
            onClick={() => {
              setStarted(true);
              onStart?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Start a joint application
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {started
            ? "Application started for both. One home, two animals."
            : "Pairs wait longer, but they keep each other calm."}
        </p>
      </div>
    );
  }
);

export default BondedPairAdoptionRow;
