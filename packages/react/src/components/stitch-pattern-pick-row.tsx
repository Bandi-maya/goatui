"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which house pattern the garment starts from. */
export interface StitchPatternPickRowProps extends React.HTMLAttributes<HTMLDivElement> {
  patterns?: string[];
  /** Pre-picked pattern for demos; null starts unpicked. */
  initialPattern?: string | null;
}

export const StitchPatternPickRow = React.forwardRef<HTMLDivElement, StitchPatternPickRowProps>(
  function StitchPatternPickRow(
    {
      className,
      patterns = ["The Saturday suit", "The garden frock", "The chore jacket"],
      initialPattern = "The garden frock",
      ...props
    },
    ref
  ) {
    const [pattern, setPattern] = React.useState<string | null>(initialPattern);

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
          <p className="text-sm font-medium text-foreground">The pattern</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            house drafts
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Our own drafts, chalked to your figure before a stitch is sewn.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {patterns.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={pattern === p}
              onClick={() => setPattern(p)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                pattern === p ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {p}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {pattern !== null
            ? pattern + ": the draft comes off the shelf and onto the table."
            : "Pick a pattern to start from; nothing is sewn from stock blocks."}
        </p>
      </div>
    );
  }
);

export default StitchPatternPickRow;
