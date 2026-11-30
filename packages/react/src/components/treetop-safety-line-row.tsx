"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The cow's tails. */
export interface TreetopSafetyLineRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const TreetopSafetyLineRow = React.forwardRef<HTMLDivElement, TreetopSafetyLineRowProps>(
  function TreetopSafetyLineRow(
    {
      className,
      options = ["The short pair","The long pair","The kids' pair"],
      initialOption = "The short pair",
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
          <p className="text-sm font-medium text-foreground">The cow's tails</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            clipped in
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The cow's tails are the two short safety lines every guest clips on at ground school; they stay on until the exit gate.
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
            ? option + ": " + (({ "The short pair":"for the grown-ups; enough reach, no tangles.","The long pair":"for the tall guests and the overhand movers.","The kids' pair":"short and light; small hands manage the clips." } as Record<string, string>)[option] ?? "")
            : "Pick the cow's tails for this briefing; the lines hang on the demo rail."}
        </p>
      </div>
    );
  }
);

export default TreetopSafetyLineRow;
