"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

/** Shortest stay a guest can book, by season. */
export interface MinimumStayRuleRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  initialNights?: number;
  summerLabel?: string;
  maxNights?: number;
  onChange?: (nights: number) => void;
}

export const MinimumStayRuleRow = React.forwardRef<HTMLDivElement, MinimumStayRuleRowProps>(
  function MinimumStayRuleRow(
    {
      className,
      initialNights = 2,
      summerLabel = "7 nights in summer",
      maxNights = 14,
      onChange,
      ...props
    },
    ref
  ) {
    const [nights, setNights] = React.useState(initialNights);
    const set = (n: number) => {
      const next = Math.min(maxNights, Math.max(1, n));
      setNights(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Minimum stay</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{summerLabel}.</p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            aria-label="Fewer nights"
            onClick={() => set(nights - 1)}
            disabled={nights <= 1}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            <MinusIcon className="h-3.5 w-3.5" />
          </button>
          <span role="status" aria-live="polite" className="min-w-16 text-center text-sm font-semibold tabular-nums text-foreground">
            {nights} {nights === 1 ? "night" : "nights"}
          </span>
          <button
            type="button"
            aria-label="More nights"
            onClick={() => set(nights + 1)}
            disabled={nights >= maxNights}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            <PlusIcon className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Longer minimums cut down on one-night turnovers.
        </p>
      </div>
    );
  }
);

export default MinimumStayRuleRow;
