"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HaemoglobinReadingTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Reading in g/dL. */
  value: number;
  /** Lowest value the drive accepts, supplied by the drive rules. */
  min: number;
  /** Highest value on the scale, supplied by the drive rules. */
  max: number;
}

/** A haemoglobin reading tile. The reading in large type, a scale from the drive minimum to the maximum with a marker, and a state in words: Within the drive range (success) or Below the drive range (warning). The range comes from the parent. A fixed line says the nurse explains the result. Not a diagnosis. */
const HaemoglobinReadingTile = React.forwardRef<HTMLDivElement, HaemoglobinReadingTileProps>(({ value, min, max, className, ...props }, ref) => {
  const ok = value >= min;
  const lo = Math.max(0, min - 3), span = Math.max(0.1, max - lo);
  const pos = Math.max(0, Math.min(100, ((value - lo) / span) * 100));
  const minPos = Math.max(0, Math.min(100, ((min - lo) / span) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", ok ? "border-success" : "border-warning", className)} {...props}>
      <p className="text-xs text-muted-foreground">Haemoglobin</p>
      <p className="text-4xl font-bold tabular-nums text-foreground">{value.toFixed(1)}<span className="ml-1 text-sm font-semibold">g/dL</span></p>
      <div role="img" aria-label={`Reading ${value.toFixed(1)}, drive minimum ${min}`} className="relative mt-4 h-2.5 rounded-md bg-muted">
        <span className="absolute top-[-4px] h-[18px] w-0.5 bg-foreground" style={{ left: `${minPos}%` }} />
        <span className={cn("absolute top-[-3px] h-4 w-4 -translate-x-1/2 rounded-md border-2 border-foreground", ok ? "bg-success" : "bg-warning")} style={{ left: `${pos}%` }} />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Drive minimum {min} g/dL</p>
      <p role="status" className="text-sm font-semibold text-foreground">{ok ? "Within the drive range" : "Below the drive range"}</p>
      <p className="text-xs text-muted-foreground">The nurse explains what this means. This is not a diagnosis.</p>
    </div>
  );
});
HaemoglobinReadingTile.displayName = "HaemoglobinReadingTile";

export { HaemoglobinReadingTile };
