"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EspressoExtractionTimerTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  seconds?: number;
  doseG?: number;
  yieldG?: number;
  minSeconds?: number;
  maxSeconds?: number;
}

/** Espresso extraction timer tile: shot time against the target window with dose and yield. */
export const EspressoExtractionTimerTile = React.forwardRef<HTMLDivElement, EspressoExtractionTimerTileProps>(function EspressoExtractionTimerTile(
  { className, seconds = 27, doseG = 18, yieldG = 36, minSeconds = 25, maxSeconds = 30, ...props }, ref
) {
  const state = seconds < minSeconds ? "Too fast" : seconds > maxSeconds ? "Too slow" : "In window";
  const tone = state === "In window" ? "text-success" : state === "Too fast" ? "text-warning" : "text-destructive";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Extraction time</p>
      <p className="mt-1 text-3xl font-bold tabular-nums text-foreground">{seconds} s</p>
      <p className={cn("mt-1 text-sm font-semibold", tone)}>{state}</p>
      <p className="text-xs tabular-nums text-muted-foreground">Target {minSeconds} to {maxSeconds} s · {doseG} g in, {yieldG} g out</p>
    </div>
  );
});
