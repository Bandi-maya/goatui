"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which council tax band an address is in, and how to challenge it. */
export interface TaxBandCheckRowProps extends React.HTMLAttributes<HTMLDivElement> {
  address?: string;
  band?: string;
  yearly?: number;
  neighboursBand?: string;
}

export const TaxBandCheckRow = React.forwardRef<HTMLDivElement, TaxBandCheckRowProps>(
  function TaxBandCheckRow(
    {
      className,
      address = "14 Orchard Lane",
      band = "C",
      yearly = 1842,
      neighboursBand = "B",
      ...props
    },
    ref
  ) {
    const [showChallenge, setShowChallenge] = React.useState(false);
    const bandGap = band > neighboursBand;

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
          <p className="text-sm font-medium text-foreground">Council tax band</p>
          <span className="rounded-md bg-primary px-2.5 py-1 text-sm font-semibold text-primary-foreground">
            Band {band}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{address}</p>
        <div className="mt-2 flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
          <span className="text-muted-foreground">This year's bill</span>
          <span className="font-semibold tabular-nums text-foreground">£{yearly.toLocaleString()}</span>
        </div>
        <button
          type="button"
          aria-expanded={showChallenge}
          onClick={() => setShowChallenge((v) => !v)}
          className="mt-3 w-full rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {showChallenge ? "Hide the challenge steps" : "Think the band is wrong?"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {showChallenge
            ? `Similar homes on your street are in Band ${neighboursBand}. Ask the listing officer for an informal check first; a formal challenge can move the bill either way.`
            : bandGap
              ? `Most neighbours are in Band ${neighboursBand}. You can check for free.`
              : "Your band matches the neighbouring homes."}
        </p>
      </div>
    );
  }
);

export default TaxBandCheckRow;
