"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DangerLevel = 1 | 2 | 3 | 4 | 5;

export interface AvalancheDangerLevelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  level?: DangerLevel;
  zone?: string;
  aspects?: string;
}

const NAMES: Record<DangerLevel, string> = { 1: "Low", 2: "Moderate", 3: "Considerable", 4: "High", 5: "Extreme" };
const FILL: Record<DangerLevel, string> = { 1: "bg-success", 2: "bg-warning", 3: "bg-warning", 4: "bg-destructive", 5: "bg-destructive" };

/** Avalanche danger level row: the 1 to 5 scale with the zone and affected aspects. */
export const AvalancheDangerLevelRow = React.forwardRef<HTMLDivElement, AvalancheDangerLevelRowProps>(function AvalancheDangerLevelRow(
  { className, level = 3, zone = "North bowls above the treeline", aspects = "North and east slopes", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{zone}</p>
        <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{level} {NAMES[level]}</p>
      </div>
      <div role="img" aria-label={`Danger level ${level} of 5, ${NAMES[level]}`} className="mt-1.5 flex gap-1">
        {([1, 2, 3, 4, 5] as DangerLevel[]).map((n) => (
          <span key={n} className={cn("h-1.5 flex-1 rounded-full", n <= level ? FILL[level] : "bg-muted")} />
        ))}
      </div>
      <p className="mt-1 break-words text-xs text-muted-foreground">{aspects}</p>
    </div>
  );
});
