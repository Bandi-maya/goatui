"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Succession sowing: a little every fortnight. */
export interface SproutSuccessionSowRowProps extends React.HTMLAttributes<HTMLDivElement> {
  crops?: string[];
  /** Pre-picked crop for demos; null starts unpicked. */
  initialCrop?: string | null;
}

export const SproutSuccessionSowRow = React.forwardRef<HTMLDivElement, SproutSuccessionSowRowProps>(
  function SproutSuccessionSowRow(
    {
      className,
      crops = ["Lettuce", "Spring onions", "Radish"],
      initialCrop = "Lettuce",
      ...props
    },
    ref
  ) {
    const [crop, setCrop] = React.useState<string | null>(initialCrop);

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
          <p className="text-sm font-medium text-foreground">Succession sowing</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            little and often
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A short row every fortnight beats a long row once.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {crops.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={crop === c}
              onClick={() => setCrop(c)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                crop === c ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {crop !== null
            ? crop + ": sown today, the next row goes in a fortnight."
            : "Pick what this fortnight's short row is."}
        </p>
      </div>
    );
  }
);

export default SproutSuccessionSowRow;
