"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The sheepskins. */
export interface WoolmillSheepskinRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const WoolmillSheepskinRow = React.forwardRef<HTMLDivElement, WoolmillSheepskinRowProps>(
  function WoolmillSheepskinRow(
    {
      className,
      options = ["The white one","The natural brown","The dyed grey"],
      initialOption = "The white one",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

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
          <p className="text-sm font-medium text-foreground">The sheepskins</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the bench
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The sheepskins drape over the bench by the fire grate; the desk brushes the day's pick before opening.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (({ "The white one":"the classic; the pushchairs test it first.","The natural brown":"the rare one; no two match, which is the point.","The dyed grey":"the modern one; the flats in town take two at a time." } as Record<string, string>)[option] ?? "")
            : 'Pick the sheepskin for the bench; it gets the morning sun.'}
        </p>
      </div>
    );
  }
);

export default WoolmillSheepskinRow;
