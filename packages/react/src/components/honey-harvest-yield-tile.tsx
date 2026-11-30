"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyHarvestYieldTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Harvest name, for example Summer 2026. */
  harvest: string;
  /** Total honey in kg. */
  kg: number;
  /** Hives harvested. */
  hives: number;
  /** Honey from the same harvest last year in kg. */
  lastYearKg?: number;
}

/** A honey harvest yield tile. Total kg in large type, the average per hive, and a comparison in words (Up 3.2 kg on last year in success, Down 1.5 kg on last year in warning) when last year is given. */
const HoneyHarvestYieldTile = React.forwardRef<HTMLDivElement, HoneyHarvestYieldTileProps>(({ harvest, kg, hives, lastYearKg, className, ...props }, ref) => {
  const diff = lastYearKg === undefined ? 0 : Math.round((kg - lastYearKg) * 10) / 10;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", lastYearKg === undefined ? "border-border" : diff >= 0 ? "border-success" : "border-warning", className)} {...props}>
      <p className="text-xs text-muted-foreground">{harvest}</p>
      <p className="text-4xl font-bold tabular-nums text-foreground">{kg}<span className="ml-1 text-sm font-semibold">kg</span></p>
      <p className="text-xs text-foreground">{hives} {hives === 1 ? "hive" : "hives"}, about {(kg / Math.max(1, hives)).toFixed(1)} kg each</p>
      {lastYearKg !== undefined && <p role="status" className="mt-1 text-sm font-semibold text-foreground">{diff === 0 ? "Same as last year" : diff > 0 ? `Up ${diff} kg on last year` : `Down ${-diff} kg on last year`}</p>}
    </div>
  );
});
HoneyHarvestYieldTile.displayName = "HoneyHarvestYieldTile";

export { HoneyHarvestYieldTile };
