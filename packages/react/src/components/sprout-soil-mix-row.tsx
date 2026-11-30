"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which compost the seeds go into. */
export interface SproutSoilMixRowProps extends React.HTMLAttributes<HTMLDivElement> {
  mixes?: string[];
  /** Pre-picked mix for demos; null starts unpicked. */
  initialMix?: string | null;
}

export const SproutSoilMixRow = React.forwardRef<HTMLDivElement, SproutSoilMixRowProps>(
  function SproutSoilMixRow(
    {
      className,
      mixes = ["Seed compost", "Multipurpose", "John Innes"],
      initialMix = "Seed compost",
      ...props
    },
    ref
  ) {
    const [mix, setMix] = React.useState<string | null>(initialMix);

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
          <p className="text-sm font-medium text-foreground">The mix</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            sieving pays
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Sieved fine for the small seed; lumps stay in the barrow.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {mixes.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mix === m}
              onClick={() => setMix(m)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                mix === m ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {mix !== null
            ? mix + ": " + (mix === "Seed compost" ? "low feed, fine tilth, what the roots want." : mix === "Multipurpose" ? "fine for the big seed, hungry for the small." : "loam-based, holds together in the pot.")
            : "Pick a mix; the seed packet says little, the roots say more."}
        </p>
      </div>
    );
  }
);

export default SproutSoilMixRow;
