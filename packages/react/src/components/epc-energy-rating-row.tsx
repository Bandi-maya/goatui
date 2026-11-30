"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const BANDS = ["A", "B", "C", "D", "E", "F", "G"] as const;

/** The home's energy certificate band, A to G. */
export interface EpcEnergyRatingRowProps extends React.HTMLAttributes<HTMLDivElement> {
  band?: string;
  score?: string;
  validUntil?: string;
}

export const EpcEnergyRatingRow = React.forwardRef<HTMLDivElement, EpcEnergyRatingRowProps>(
  function EpcEnergyRatingRow(
    {
      className,
      band = "C",
      score = "72 out of 100",
      validUntil = "May 2031",
      ...props
    },
    ref
  ) {
    const [shown, setShown] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Energy certificate</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            Valid until {validUntil}
          </span>
        </div>
        <div className="mt-2 flex gap-1" role="img" aria-label={`Rated band ${band}, ${score}`}>
          {BANDS.map((b) => (
            <span
              key={b}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-md text-xs font-medium tabular-nums",
                b === band ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"
              )}
            >
              {b}
            </span>
          ))}
        </div>
        <button
          type="button"
          aria-expanded={shown}
          onClick={() => setShown((v) => !v)}
          className="mt-3 rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {shown ? "Hide what this means" : "What does this mean?"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {shown
            ? `Band ${band}, ${score}. A is the most efficient. The certificate lists suggested improvements on its second page.`
            : "Every home for sale has one; ask the agent for the full certificate."}
        </p>
      </div>
    );
  }
);

export default EpcEnergyRatingRow;
