"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The retainer cases. */
export interface BraceslobbyCaseRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const BraceslobbyCaseRow = React.forwardRef<HTMLDivElement, BraceslobbyCaseRowProps>(
  function BraceslobbyCaseRow(
    {
      className,
      options = ["The blue one","The pink one","The see-through one"],
      initialOption = "The blue one",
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
          <p className="text-sm font-medium text-foreground">The retainer cases</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the shelf
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The retainer cases sell at the desk; three colours sit on the shelf and one always leads.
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
            ? option + ": " + (({ "The blue one":"the safe pick; hard to lose in a school bag.","The pink one":"the loud one; never left in a lunch hall.","The see-through one":"the tidy one; you can see the retainer is home." } as Record<string, string>)[option] ?? "")
            : 'Pick the case to lead on the shelf; the doors open at nine.'}
        </p>
      </div>
    );
  }
);

export default BraceslobbyCaseRow;
