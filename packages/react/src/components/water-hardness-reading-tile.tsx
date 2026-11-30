"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WaterHardnessReadingTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  ppm?: number;
}

/** Water hardness reading tile: hardness in ppm with a filter verdict for the espresso machine. */
export const WaterHardnessReadingTile = React.forwardRef<HTMLDivElement, WaterHardnessReadingTileProps>(function WaterHardnessReadingTile(
  { className, ppm = 110, ...props }, ref
) {
  const verdict = ppm <= 120 ? "Good" : ppm <= 180 ? "Watch scale" : "Change filter";
  const tone = ppm <= 120 ? "text-success" : ppm <= 180 ? "text-warning" : "text-destructive";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Water hardness</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{ppm} ppm</p>
      <p className={cn("mt-1 text-sm font-semibold", tone)}>{verdict}</p>
      <p className="text-xs text-muted-foreground">Target 75 to 120 ppm</p>
    </div>
  );
});
