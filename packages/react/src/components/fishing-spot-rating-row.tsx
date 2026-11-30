"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishingSpotRatingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Spot name. */
  spot: string;
  /** Rating from 0 to max. */
  rating: number;
  /** Highest rating. */
  max?: number;
  /** Visits to this spot. */
  visits: number;
  /** Short note. */
  note?: string;
}

/** A fishing spot rating row. Spot, a row of filled and empty squares with the rating in words (4 of 5), the visit count and an optional note. Rating at or above four fifths of the maximum uses the success frame. */
const FishingSpotRatingRow = React.forwardRef<HTMLDivElement, FishingSpotRatingRowProps>(({ spot, rating, max = 5, visits, note, className, ...props }, ref) => {
  const r = Math.max(0, Math.min(max, Math.round(rating)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", r >= max * 0.8 ? "border-success" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{spot}</p><p className="text-xs font-semibold text-foreground">{r} of {max}</p></div>
      <div role="img" aria-label={`${r} of ${max}`} className="mt-1.5 flex gap-1">{Array.from({ length: max }, (_, i) => <span key={i} className={cn("h-2.5 w-5 rounded-md border-2 border-foreground", i < r ? "bg-foreground" : "bg-card")} />)}</div>
      <p className="mt-1.5 text-xs text-muted-foreground">{visits} {visits === 1 ? "visit" : "visits"}{note ? `, ${note}` : ""}</p>
    </div>
  );
});
FishingSpotRatingRow.displayName = "FishingSpotRatingRow";

export { FishingSpotRatingRow };
