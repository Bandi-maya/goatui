"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The hardscape: set before any water goes in. */
export interface TankHardscapeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  styles?: string[];
  /** Pre-picked style for demos; null starts unpicked. */
  initialStyle?: string | null;
}

export const TankHardscapeRow = React.forwardRef<HTMLDivElement, TankHardscapeRowProps>(
  function TankHardscapeRow(
    {
      className,
      styles = ["Dragon stone and wood", "River pebbles", "Bare bottom"],
      initialStyle = "Dragon stone and wood",
      ...props
    },
    ref
  ) {
    const [style, setStyle] = React.useState<string | null>(initialStyle);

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
          <p className="text-sm font-medium text-foreground">Hardscape</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            set before water
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Rock on the glass bottom, never on the gravel slope; nothing leaning.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {styles.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={style === s}
              onClick={() => setStyle(s)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                style === s ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {style !== null
            ? style + ": " + (style === "Bare bottom" ? "easy cleaning, the breeders' choice." : "wobbled hard before a drop of water.")
            : "Pick a hardscape; everything else plants around it."}
        </p>
      </div>
    );
  }
);

export default TankHardscapeRow;
