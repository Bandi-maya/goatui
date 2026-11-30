"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrailheadParkingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Car park name. */
  lot: string;
  /** Spaces left, supplied by the parent. */
  spacesLeft: number;
  /** Total spaces. */
  capacity: number;
  /** Fee text, for example $8 a day or Free. */
  fee: string;
  /** Arrive-by advice text, for example Arrive before 8:00 am. */
  advice?: string;
}

/** A trailhead parking row. Car park and fee, spaces left in words (Lot full, Only 4 spaces left, 38 spaces left) with a bar and a coloured frame from the destructive, warning and success tokens, and an optional arrive-by line. */
const TrailheadParkingRow = React.forwardRef<HTMLDivElement, TrailheadParkingRowProps>(({ lot, spacesLeft, capacity, fee, advice, className, ...props }, ref) => {
  const full = spacesLeft <= 0, low = !full && spacesLeft / Math.max(1, capacity) < 0.2;
  const pct = Math.min(100, Math.round(((capacity - Math.max(0, spacesLeft)) / Math.max(1, capacity)) * 100));
  const word = full ? "Lot full" : low ? `Only ${spacesLeft} ${spacesLeft === 1 ? "space" : "spaces"} left` : `${spacesLeft} spaces left`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", full ? "border-destructive" : low ? "border-warning" : "border-success", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{lot}</p><p className="text-xs text-foreground">{fee}</p></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{word} of {capacity}</p>
      <div className="mt-1.5 h-2 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", full ? "bg-destructive" : low ? "bg-warning" : "bg-success")} style={{ width: `${pct}%` }} /></div>
      {advice && <p className="mt-1.5 text-xs text-muted-foreground">{advice}</p>}
    </div>
  );
});
TrailheadParkingRow.displayName = "TrailheadParkingRow";

export { TrailheadParkingRow };
