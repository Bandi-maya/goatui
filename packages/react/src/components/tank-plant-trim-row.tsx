"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Trimming cadence for the planted tank. */
export interface TankPlantTrimRowProps extends React.HTMLAttributes<HTMLDivElement> {
  cadences?: string[];
  /** Pre-picked cadence for demos; null starts unpicked. */
  initialTrim?: string | null;
}

export const TankPlantTrimRow = React.forwardRef<HTMLDivElement, TankPlantTrimRowProps>(
  function TankPlantTrimRow(
    {
      className,
      cadences = ["Weekly", "Fortnightly", "When it reaches the top"],
      initialTrim = "Weekly",
      ...props
    },
    ref
  ) {
    const [trim, setTrim] = React.useState<string | null>(initialTrim);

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
          <p className="text-sm font-medium text-foreground">Plant trim</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            little and often
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Cuttings get replanted at the back; nothing goes to waste.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {cadences.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={trim === c}
              onClick={() => setTrim(c)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                trim === c ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {trim !== null
            ? trim + ": the stems stay bushy and the light reaches the floor."
            : "Pick a trim cadence; sharp scissors, clean cuts."}
        </p>
      </div>
    );
  }
);

export default TankPlantTrimRow;
