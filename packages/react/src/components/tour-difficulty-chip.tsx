"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TourDifficultyChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Level from 1 to max, set by the operator. */
  level: number;
  /** Highest level. */
  max?: number;
  /** Distance in km. */
  distanceKm?: number;
}

/** A tour difficulty chip. Filled and empty squares with the level in words (Level 2 of 4) and the distance. The level and its meaning come from the operator, so the chip gives no advice. */
const TourDifficultyChip = React.forwardRef<HTMLSpanElement, TourDifficultyChipProps>(({ level, max = 4, distanceKm, className, ...props }, ref) => {
  const l = Math.max(1, Math.min(max, Math.round(level)));
  return (
    <span ref={ref} className={cn("inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md border-2 border-border bg-card px-1.5 py-0.5 text-xs font-semibold text-foreground", className)} {...props}>
      <span aria-hidden className="flex gap-0.5">{Array.from({ length: max }, (_, i) => <span key={i} className={cn("h-2.5 w-2.5 rounded-md border-2 border-foreground", i < l ? "bg-foreground" : "bg-card")} />)}</span>
      <span>Level {l} of {max}</span>
      {distanceKm !== undefined && <span className="text-muted-foreground">{distanceKm} km</span>}
    </span>
  );
});
TourDifficultyChip.displayName = "TourDifficultyChip";

export { TourDifficultyChip };
