"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How the cuffs are made. */
export interface StitchCuffStyleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  cuffs?: string[];
  /** Pre-picked cuff for demos; null starts unpicked. */
  initialCuff?: string | null;
}

export const StitchCuffStyleRow = React.forwardRef<HTMLDivElement, StitchCuffStyleRowProps>(
  function StitchCuffStyleRow(
    {
      className,
      cuffs = ["Button cuff", "Double cuff", "Cocktail"],
      initialCuff = "Double cuff",
      ...props
    },
    ref
  ) {
    const [cuff, setCuff] = React.useState<string | null>(initialCuff);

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
          <p className="text-sm font-medium text-foreground">Cuffs</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            your call
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The cuff makes the shirt; pick how it closes.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {cuffs.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cuff === c}
              onClick={() => setCuff(c)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                cuff === c ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {cuff !== null
            ? cuff + ": cut and interlined to match the collar."
            : "Pick a cuff; links are your own for a double."}
        </p>
      </div>
    );
  }
);

export default StitchCuffStyleRow;
