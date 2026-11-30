"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Background foil for the back pane. */
export interface TankBackgroundFoilRowProps extends React.HTMLAttributes<HTMLDivElement> {
  foils?: string[];
  /** Pre-picked foil for demos; null starts unpicked. */
  initialFoil?: string | null;
}

export const TankBackgroundFoilRow = React.forwardRef<HTMLDivElement, TankBackgroundFoilRowProps>(
  function TankBackgroundFoilRow(
    {
      className,
      foils = ["Black", "Blue", "None"],
      initialFoil = "Black",
      ...props
    },
    ref
  ) {
    const [foil, setFoil] = React.useState<string | null>(initialFoil);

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
          <p className="text-sm font-medium text-foreground">Background</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            hides the cables
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Foil on the outside of the back pane, smoothed with a card.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {foils.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={foil === f}
              onClick={() => setFoil(f)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                foil === f ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {foil !== null
            ? foil + ": " + (foil === "Black" ? "the greens go electric against it." : foil === "Blue" ? "the classic shop-tank look." : "the room shows through; cables on show too.")
            : "Pick a foil; black makes the plants pop."}
        </p>
      </div>
    );
  }
);

export default TankBackgroundFoilRow;
