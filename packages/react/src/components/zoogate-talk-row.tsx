"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The keeper talk board. */
export interface ZoogateTalkRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const ZoogateTalkRow = React.forwardRef<HTMLDivElement, ZoogateTalkRowProps>(
  function ZoogateTalkRow(
    {
      className,
      options = ["The lemur talk","The penguin feed","The big cat talk"],
      initialOption = "The lemur talk",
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
          <p className="text-sm font-medium text-foreground">The keeper talk board</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            today's pick
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The desk pushes one keeper talk each day; the chalked pick goes on the board by the till.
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
            ? option + ": " + (({ "The lemur talk":"the warm-up act; the lemurs do all the work.","The penguin feed":"the lunchtime one; arrive early for the front row.","The big cat talk":"the crowd-puller; the whole zoo turns up." } as Record<string, string>)[option] ?? "")
            : 'Pick the talk for the board; the first visitors are at ten.'}
        </p>
      </div>
    );
  }
);

export default ZoogateTalkRow;
