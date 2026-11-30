"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Weekly storytime for little listeners. */
export interface StorytimeSessionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  ages?: string;
  where?: string;
}

export const StorytimeSessionRow = React.forwardRef<HTMLDivElement, StorytimeSessionRowProps>(
  function StorytimeSessionRow(
    {
      className,
      when = "Wednesdays and Saturdays, 10:30 AM",
      ages = "under 5s and their grown-ups",
      where = "the children's corner, ground floor",
      ...props
    },
    ref
  ) {
    const [saved, setSaved] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Storytime</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Stories, rhymes and a shaky tambourine for {ages}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Find us in {where}. Just drop in, no ticket.</p>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            saved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {saved ? "Saved to your visits" : "Save storytime"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved ? "Saved. Cushions go fast, so arrive a few minutes early." : "Grown-ups stay and join in too."}
        </p>
      </div>
    );
  }
);

export default StorytimeSessionRow;
