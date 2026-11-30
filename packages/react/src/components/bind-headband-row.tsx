"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The headbands at the spine ends. */
export interface BindHeadbandRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const BindHeadbandRow = React.forwardRef<HTMLDivElement, BindHeadbandRowProps>(
  function BindHeadbandRow(
    {
      className,
      options = ["Two-colour silk","Plain cotton","None"],
      initialOption = "Two-colour silk",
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
          <p className="text-sm font-medium text-foreground">Headbands</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            top and tail
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A worked headband takes the pull when the book comes off the shelf.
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
            ? option + ": " + (option === "Two-colour silk" ? "green and cream, worked over a cord core; the ledger gets these." : 
              option === "Plain cotton" ? "neat and quick; the reading copies wear them." :
              "the paperback look; the spine ends sit bare.")
            : "Pick a headband; the core cord is already cut."}
        </p>
      </div>
    );
  }
);

export default BindHeadbandRow;
