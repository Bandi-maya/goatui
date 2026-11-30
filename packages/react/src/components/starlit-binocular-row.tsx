"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The binocular shelf. */
export interface StarlitBinocularRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const StarlitBinocularRow = React.forwardRef<HTMLDivElement, StarlitBinocularRowProps>(
  function StarlitBinocularRow(
    {
      className,
      options = ["The 8x42","The 10x50","The big 15s"],
      initialOption = "The 8x42",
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
          <p className="text-sm font-medium text-foreground">Binocular shelf</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            sign out
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Three pairs sit on the desk for visitors to sign out for the lawn.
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
            ? option + ": " + (({ "The 8x42":"light enough for children; the whole sky at a glance.","The 10x50":"a step closer; the moon fills the view.","The big 15s":"needs the tripod; Saturn earns a gasp." } as Record<string, string>)[option] ?? "")
            : 'Pick a pair; the strap clips hang below the shelf.'}
        </p>
      </div>
    );
  }
);

export default StarlitBinocularRow;
