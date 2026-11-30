"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Our roll or your own cloth. */
export interface StitchClothSourceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  sources?: string[];
  /** Pre-picked source for demos; null starts unpicked. */
  initialSource?: string | null;
}

export const StitchClothSourceRow = React.forwardRef<HTMLDivElement, StitchClothSourceRowProps>(
  function StitchClothSourceRow(
    {
      className,
      sources = ["From our roll", "Bring your own"],
      initialSource = "From our roll",
      ...props
    },
    ref
  ) {
    const [source, setSource] = React.useState<string | null>(initialSource);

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
          <p className="text-sm font-medium text-foreground">The cloth</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            either way
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Cut from our rolls, or bring the length you have been saving.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {sources.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={source === s}
              onClick={() => setSource(s)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                source === s ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {source !== null
            ? source + ": " + (source === "From our roll" ? "priced with the garment, cut generous." : "we check the length and the shrink before we cut.")
            : "Pick where the cloth comes from."}
        </p>
      </div>
    );
  }
);

export default StitchClothSourceRow;
