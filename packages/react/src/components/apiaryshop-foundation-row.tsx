"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The foundation packs. */
export interface ApiaryshopFoundationRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const ApiaryshopFoundationRow = React.forwardRef<HTMLDivElement, ApiaryshopFoundationRowProps>(
  function ApiaryshopFoundationRow(
    {
      className,
      options = ["The wired deep","The unwired shallow","The starter strips"],
      initialOption = "The wired deep",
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
          <p className="text-sm font-medium text-foreground">The foundation packs</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the flat shelf
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The foundation packs lie flat on the shelf; the desk keeps them away from the heater so the sheets stay true.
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
            ? option + ": " + (({ "The wired deep":"for the brood boxes; the wires hold the comb straight.","The unwired shallow":"for the honey supers; cuts clean for chunk comb.","The starter strips":"the natural one; lets the bees draw their own." } as Record<string, string>)[option] ?? "")
            : 'Pick the pack for the shelf front; the spring orders start this week.'}
        </p>
      </div>
    );
  }
);

export default ApiaryshopFoundationRow;
