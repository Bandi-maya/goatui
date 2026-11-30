"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The stretchers. */
export interface UmbrellamenderStretcherRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const UmbrellamenderStretcherRow = React.forwardRef<HTMLDivElement, UmbrellamenderStretcherRowProps>(
  function UmbrellamenderStretcherRow(
    {
      className,
      options = ["The long set","The short set","The folding set"],
      initialOption = "The long set",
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
          <p className="text-sm font-medium text-foreground">The stretchers</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the flat box
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The stretchers lie in the flat box; the pick is which set lifts the ribs.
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
            ? option + ": " + (({ "The long set":"the long set; reach for the full-size jobs.","The short set":"the short set; brisk little arms for the town umbrellas.","The folding set":"the folding set; two joints each, for the ones that pack away." } as Record<string, string>)[option] ?? "")
            : 'Pick a set; the ribs get their lift.'}
        </p>
      </div>
    );
  }
);

export default UmbrellamenderStretcherRow;
