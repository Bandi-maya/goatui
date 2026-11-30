"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pool towel cards: how many are out and when they are due back. */
export interface PoolTowelCardRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReturn"> {
  cardsOut?: number;
  dueLabel?: string;
  onReturn?: (remaining: number) => void;
}

export const PoolTowelCardRow = React.forwardRef<HTMLDivElement, PoolTowelCardRowProps>(
  function PoolTowelCardRow(
    { className, cardsOut = 2, dueLabel = "6 PM", onReturn, ...props },
    ref
  ) {
    const [out, setOut] = React.useState(cardsOut);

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
          <p className="text-sm font-medium text-foreground">Pool towel cards</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              out === 0 ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
            )}
          >
            {out === 0 ? "All returned" : `${out} out`}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {out === 0
            ? "Nothing due back. Enjoy the pool tomorrow."
            : `${out} ${out === 1 ? "card" : "cards"} out, due back by ${dueLabel} or Rs 200 each goes on the folio.`}
        </p>
        {out > 0 && (
          <button
            type="button"
            onClick={() => {
              const remaining = out - 1;
              setOut(remaining);
              onReturn?.(remaining);
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Return a card
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {out === 0 ? "Balance clear." : `${out} still out.`}
        </p>
      </div>
    );
  }
);

export default PoolTowelCardRow;
