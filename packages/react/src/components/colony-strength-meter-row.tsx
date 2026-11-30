"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ColonyStrengthMeterRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Hive name or number. */
  hive: string;
  /** Frames covered with bees. */
  frames: number;
  /** Frames at or above which the colony counts as strong. */
  strongAt?: number;
  /** Frames below which the colony counts as weak. */
  weakBelow?: number;
  /** Largest number of frames on the meter. */
  max?: number;
}

/** A colony strength meter row. Hive, frames of bees as a segmented meter with the count in words, and a state: Weak (warning), Fair (primary) or Strong (success). The thresholds come from the parent. */
const ColonyStrengthMeterRow = React.forwardRef<HTMLDivElement, ColonyStrengthMeterRowProps>(({ hive, frames, strongAt = 8, weakBelow = 4, max = 10, className, ...props }, ref) => {
  const weak = frames < weakBelow, strong = frames >= strongAt;
  const word = weak ? "Weak" : strong ? "Strong" : "Fair";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", weak ? "border-warning" : strong ? "border-success" : "border-primary", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{hive}</p><p role="status" className="text-xs font-semibold text-foreground">{word}, {frames} {frames === 1 ? "frame" : "frames"} of bees</p></div>
      <div role="meter" aria-label="Frames covered with bees" aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(frames, max)} className="mt-2 flex gap-1">
        {Array.from({ length: max }, (_, i) => <span key={i} className={cn("h-3 min-w-0 flex-1 rounded-md border-2 border-foreground", i < frames ? (weak ? "bg-warning" : strong ? "bg-success" : "bg-primary") : "bg-card")} />)}
      </div>
    </div>
  );
});
ColonyStrengthMeterRow.displayName = "ColonyStrengthMeterRow";

export { ColonyStrengthMeterRow };
