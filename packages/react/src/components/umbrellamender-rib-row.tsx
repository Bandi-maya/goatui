"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The ribs. */
export interface UmbrellamenderRibRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const UmbrellamenderRibRow = React.forwardRef<HTMLDivElement, UmbrellamenderRibRowProps>(
  function UmbrellamenderRibRow(
    {
      className,
      options = ["The long one","The short one","The curved one"],
      initialOption = "The long one",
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
          <p className="text-sm font-medium text-foreground">The ribs</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the long tin
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The spare ribs wait in the long tin; the pick is which one takes the place of the bent one.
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
            ? option + ": " + (({ "The long one":"the long one; right for the big walking umbrellas.","The short one":"the short one; neat on the little folding ones.","The curved one":"the curved one; it sets the shape at the edge." } as Record<string, string>)[option] ?? "")
            : 'Pick a rib; the mend takes shape.'}
        </p>
      </div>
    );
  }
);

export default UmbrellamenderRibRow;
