"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Cross-country result with per-kilometre splits on tap. */
export interface CrossCountryFinishRowProps extends React.HTMLAttributes<HTMLDivElement> {
  runner?: string;
  position?: number;
  fieldSize?: number;
  time?: string;
  seasonBest?: boolean;
  splits?: string[];
}

export const CrossCountryFinishRow = React.forwardRef<HTMLDivElement, CrossCountryFinishRowProps>(
  function CrossCountryFinishRow(
    {
      className,
      runner = "Kabir M.",
      position = 6,
      fieldSize = 84,
      time = "14:52",
      seasonBest = true,
      splits = ["5:01", "4:58", "4:53"],
      ...props
    },
    ref
  ) {
    const [showSplits, setShowSplits] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Cross-country finish</p>
          {seasonBest && (
            <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
              Season best
            </span>
          )}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs text-muted-foreground">Position</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">
              {position} of {fieldSize}
            </p>
          </div>
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs text-muted-foreground">Time</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">{time}</p>
          </div>
        </div>
        <button
          type="button"
          aria-expanded={showSplits}
          onClick={() => setShowSplits((v) => !v)}
          className="mt-3 w-full rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {showSplits ? "Hide splits" : "Show kilometre splits"}
        </button>
        <div role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {showSplits ? (
            <span className="flex justify-between tabular-nums">
              {splits.map((split, i) => (
                <span key={i}>
                  km{i + 1} {split}
                </span>
              ))}
            </span>
          ) : (
            `${runner} gained four places in the final kilometre.`
          )}
        </div>
      </div>
    );
  }
);

export default CrossCountryFinishRow;
