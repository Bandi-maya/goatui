"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const TIER_NOTES = [
  "One tier, one sponge: simple and proud of it.",
  "Two tiers stack tall and travel in one box.",
  "Three tiers stands about knee-high; it travels in two boxes.",
  "Four tiers is a proper tower; we assemble it at the venue.",
];

/** How many tiers the cake stands. */
export interface CakeTierCountRowProps extends React.HTMLAttributes<HTMLDivElement> {
  maxTiers?: number;
  /** Starting tier count for demos. */
  initialTiers?: number;
  note?: string;
}

export const CakeTierCountRow = React.forwardRef<HTMLDivElement, CakeTierCountRowProps>(
  function CakeTierCountRow(
    {
      className,
      maxTiers = 4,
      initialTiers = 2,
      note = "each tier is its own bake, dowelled and stacked on the morning",
      ...props
    },
    ref
  ) {
    const [tiers, setTiers] = React.useState(initialTiers);
    const lower = Math.max(1, Math.min(tiers, maxTiers));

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
          <p className="text-sm font-medium text-foreground">Tiers</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            how tall
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Height without waste: {note}.</p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            aria-label="Fewer tiers"
            disabled={lower <= 1}
            onClick={() => setTiers((t) => Math.max(1, t - 1))}
            className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            Fewer
          </button>
          <span className="min-w-16 text-center text-sm font-medium tabular-nums text-foreground">
            {lower} {lower === 1 ? "tier" : "tiers"}
          </span>
          <button
            type="button"
            aria-label="More tiers"
            disabled={lower >= maxTiers}
            onClick={() => setTiers((t) => Math.min(maxTiers, t + 1))}
            className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            More
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {TIER_NOTES[lower - 1]}
        </p>
      </div>
    );
  }
);

export default CakeTierCountRow;
