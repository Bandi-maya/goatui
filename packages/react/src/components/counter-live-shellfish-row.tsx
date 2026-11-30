"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Live, cooked or dressed shellfish. */
export interface CounterLiveShellfishRowProps extends React.HTMLAttributes<HTMLDivElement> {
  preps?: string[];
  /** Pre-picked preparation for demos; null starts unpicked. */
  initialPrep?: string | null;
  orderBy?: string;
}

export const CounterLiveShellfishRow = React.forwardRef<HTMLDivElement, CounterLiveShellfishRowProps>(
  function CounterLiveShellfishRow(
    {
      className,
      preps = ["Live", "Cooked", "Dressed"],
      initialPrep = "Dressed",
      orderBy = "midday",
      ...props
    },
    ref
  ) {
    const [prep, setPrep] = React.useState<string | null>(initialPrep);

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
          <p className="text-sm font-medium text-foreground">Shellfish</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            order by {orderBy}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Crabs and lobsters in the tank; prawns cooked on the morning.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {preps.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={prep === p}
              onClick={() => setPrep(p)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                prep === p ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {p}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {prep === "Live"
            ? "Live from the tank, bagged with seawater; order by " + orderBy + "."
            : prep === "Cooked"
              ? "Cooked this morning, ready to crack."
              : prep === "Dressed"
                ? "Dressed: ready for the table, brown meat in the shell."
                : "Live, cooked or dressed; the tank decides the price."}
        </p>
      </div>
    );
  }
);

export default CounterLiveShellfishRow;
