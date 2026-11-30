"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The recall batches. */
export interface DentalfrontRecallRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const DentalfrontRecallRow = React.forwardRef<HTMLDivElement, DentalfrontRecallRowProps>(
  function DentalfrontRecallRow(
    {
      className,
      options = ["The six-month lot","The yearly lot","The hygienist lot"],
      initialOption = "The six-month lot",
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
          <p className="text-sm font-medium text-foreground">The recall batches</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the card index
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The recall batches live in the card index by the desk; the desk works one lot at a time, a card for every patient due a look.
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
            ? option + ": " + (({ "The six-month lot":"the big one; the regulars expect their card on the dot.","The yearly lot":"the slower one; mostly the new joiners from spring.","The hygienist lot":"the tidy one; the scale-and-polish regulars fill it fast." } as Record<string, string>)[option] ?? "")
            : 'Pick the batch to work; the cards go out on Fridays.'}
        </p>
      </div>
    );
  }
);

export default DentalfrontRecallRow;
