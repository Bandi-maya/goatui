"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Plain, or marinated on the morning. */
export interface CounterMarinadeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  marinades?: string[];
  /** Pre-picked marinade for demos; null starts unpicked. */
  initialMarinade?: string | null;
}

export const CounterMarinadeRow = React.forwardRef<HTMLDivElement, CounterMarinadeRowProps>(
  function CounterMarinadeRow(
    {
      className,
      marinades = ["Plain", "Garlic and herb", "Piri piri"],
      initialMarinade = "Garlic and herb",
      ...props
    },
    ref
  ) {
    const [marinade, setMarinade] = React.useState<string | null>(initialMarinade);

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
          <p className="text-sm font-medium text-foreground">Marinade</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            made fresh
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The day's marinades are mixed on the morning, no jars.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {marinades.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={marinade === m}
              onClick={() => setMarinade(m)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                marinade === m ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {marinade !== null
            ? marinade + ": made up this morning, no extra charge."
            : "Plain is no shame; the marinades are there if you want them."}
        </p>
      </div>
    );
  }
);

export default CounterMarinadeRow;
