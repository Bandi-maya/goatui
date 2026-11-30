"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FitVote = "small" | "true" | "large";

/** Community fit scale: where buyers say this item sits between runs small and runs large. */
export interface FitScaleSliderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onVote"> {
  smallPct?: number;
  truePct?: number;
  largePct?: number;
  votes?: number;
  onVote?: (vote: FitVote) => void;
}

export const FitScaleSlider = React.forwardRef<HTMLDivElement, FitScaleSliderProps>(
  function FitScaleSlider(
    { className, smallPct = 18, truePct = 68, largePct = 14, votes = 412, onVote, ...props },
    ref
  ) {
    const [mine, setMine] = React.useState<FitVote | null>(null);
    const marker = smallPct >= largePct ? (smallPct / 2) * -1 : largePct / 2;
    const left = 50 + marker;

    const vote = (v: FitVote) => {
      setMine(v);
      onVote?.(v);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-serif text-lg text-foreground">How does it fit?</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {(votes + (mine ? 1 : 0)).toLocaleString("en-IN")} buyers weighed in
          </p>
        </div>
        <div className="relative mt-4 h-1.5 rounded-full bg-gradient-to-r from-warning/60 via-success/60 to-warning/60">
          <span
            className="absolute -top-1 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-card bg-primary shadow"
            style={{ left: `${left}%` }}
            aria-hidden="true"
          />
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
          <button
            type="button"
            onClick={() => vote("small")}
            className={cn(
              "rounded-md border px-1 py-1.5 transition-colors tabular-nums",
              mine === "small"
                ? "border-primary bg-primary/10 text-primary"
                : "border-transparent bg-transparent text-muted-foreground hover:border-border"
            )}
          >
            Runs small ({smallPct}%)
          </button>
          <button
            type="button"
            onClick={() => vote("true")}
            className={cn(
              "rounded-md border px-1 py-1.5 transition-colors tabular-nums",
              mine === "true"
                ? "border-primary bg-primary/10 text-primary"
                : "border-transparent bg-transparent text-muted-foreground hover:border-border"
            )}
          >
            True to size ({truePct}%)
          </button>
          <button
            type="button"
            onClick={() => vote("large")}
            className={cn(
              "rounded-md border px-1 py-1.5 transition-colors tabular-nums",
              mine === "large"
                ? "border-primary bg-primary/10 text-primary"
                : "border-transparent bg-transparent text-muted-foreground hover:border-border"
            )}
          >
            Runs large ({largePct}%)
          </button>
        </div>
        <p className="mt-2 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          {mine ? "Thanks, your fit note is counted." : "Tap the option that matched your order."}
        </p>
      </div>
    );
  }
);

export default FitScaleSlider;
