"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which cut, fresh off the block. */
export interface CounterCutTypeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  cuts?: string[];
  /** Pre-picked cut for demos; null starts unpicked. */
  initialCut?: string | null;
  note?: string;
}

export const CounterCutTypeRow = React.forwardRef<HTMLDivElement, CounterCutTypeRowProps>(
  function CounterCutTypeRow(
    {
      className,
      cuts = ["Ribeye", "Sirloin", "Rump", "Diced"],
      initialCut = "Sirloin",
      note = "cut to order on the block, thickness is up to you",
      ...props
    },
    ref
  ) {
    const [cut, setCut] = React.useState<string | null>(initialCut);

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
          <p className="text-sm font-medium text-foreground">The cut</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the block
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Every joint the same story: {note}.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {cuts.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cut === c}
              onClick={() => setCut(c)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                cut === c ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {cut !== null
            ? cut + ": cut fresh while you wait, wrapped in paper."
            : "Pick a cut; we cut to order, never from the pre-pack fridge."}
        </p>
      </div>
    );
  }
);

export default CounterCutTypeRow;
