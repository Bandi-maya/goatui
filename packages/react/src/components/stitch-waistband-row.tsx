"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How the trousers close at the waist. */
export interface StitchWaistbandRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialWaist?: string | null;
}

export const StitchWaistbandRow = React.forwardRef<HTMLDivElement, StitchWaistbandRowProps>(
  function StitchWaistbandRow(
    {
      className,
      options = ["Side adjusters", "Belt loops"],
      initialWaist = "Side adjusters",
      ...props
    },
    ref
  ) {
    const [waist, setWaist] = React.useState<string | null>(initialWaist);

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
          <p className="text-sm font-medium text-foreground">Waistband</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            as you wear it
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          How the trousers stay up decides how the waistband is built.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={waist === o}
              onClick={() => setWaist(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                waist === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {waist !== null
            ? waist + ": " + (waist === "Side adjusters" ? "no belt needed; a clean waist under a jacket." : "room for your own belt, loops sewn to last.")
            : "Pick how the trousers close at the waist."}
        </p>
      </div>
    );
  }
);

export default StitchWaistbandRow;
