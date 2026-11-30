"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How high the grow light hangs above the tops. */
export interface SproutGrowLightRowProps extends React.HTMLAttributes<HTMLDivElement> {
  heights?: string[];
  /** Pre-picked height for demos; null starts unpicked. */
  initialHeight?: string | null;
}

export const SproutGrowLightRow = React.forwardRef<HTMLDivElement, SproutGrowLightRowProps>(
  function SproutGrowLightRow(
    {
      className,
      heights = ["15 cm", "30 cm", "45 cm"],
      initialHeight = "30 cm",
      ...props
    },
    ref
  ) {
    const [height, setHeight] = React.useState<string | null>(initialHeight);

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
          <p className="text-sm font-medium text-foreground">Grow light height</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            watch the tops
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Too far and they stretch, too near and they scorch; raise it as they reach.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {heights.map((h) => (
            <button
              key={h}
              type="button"
              aria-pressed={height === h}
              onClick={() => setHeight(h)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium tabular-nums transition-colors active:scale-[0.97] motion-reduce:transition-none",
                height === h ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {h}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {height !== null
            ? height + " above the tops; check the gap every few days."
            : "Pick a height above the tops."}
        </p>
      </div>
    );
  }
);

export default SproutGrowLightRow;
