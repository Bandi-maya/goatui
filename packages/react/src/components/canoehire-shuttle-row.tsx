"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The shuttle runs. */
export interface CanoehireShuttleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const CanoehireShuttleRow = React.forwardRef<HTMLDivElement, CanoehireShuttleRowProps>(
  function CanoehireShuttleRow(
    {
      className,
      options = ["The top put-in","The middle put-in","The bottom take-out"],
      initialOption = "The top put-in",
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
          <p className="text-sm font-medium text-foreground">The shuttle runs</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            up the lane
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The shuttle carries hirers and hulls up the lane; the desk picks the next run.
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
            ? option + ": " + (({ "The top put-in":"the long one; a lazy two hours back down.","The middle put-in":"the short one; right for a first hour.","The bottom take-out":"the lift home; for the one-way hires." } as Record<string, string>)[option] ?? "")
            : 'Pick the run; the clock starts.'}
        </p>
      </div>
    );
  }
);

export default CanoehireShuttleRow;
