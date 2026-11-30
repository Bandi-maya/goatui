"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CounterThickness {
  label: string;
  note: string;
}

/** How thick the steaks are cut. */
export interface CounterThicknessRowProps extends React.HTMLAttributes<HTMLDivElement> {
  thicknesses?: CounterThickness[];
  /** Pre-picked thickness for demos; null starts unpicked. */
  initialThickness?: string | null;
}

export const CounterThicknessRow = React.forwardRef<HTMLDivElement, CounterThicknessRowProps>(
  function CounterThicknessRow(
    {
      className,
      thicknesses = [
        { label: "2 cm", note: "quick fry, three minutes a side" },
        { label: "3 cm", note: "the counter favourite" },
        { label: "4 cm", note: "sear it, then the oven" },
      ],
      initialThickness = "3 cm",
      ...props
    },
    ref
  ) {
    const [thick, setThick] = React.useState<string | null>(initialThickness);
    const current = thicknesses.find((t) => t.label === thick);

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
          <p className="text-sm font-medium text-foreground">Thickness</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            cut to order
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Show the knife where; the band saw does the rest.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {thicknesses.map((t) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={thick === t.label}
              onClick={() => setThick(t.label)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium tabular-nums transition-colors active:scale-[0.97] motion-reduce:transition-none",
                thick === t.label ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? current.label + ": " + current.note + "." : "Pick a thickness; no charge for the cut."}
        </p>
      </div>
    );
  }
);

export default CounterThicknessRow;
