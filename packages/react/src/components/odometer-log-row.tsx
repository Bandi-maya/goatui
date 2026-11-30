"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OdometerLogRowProps extends React.HTMLAttributes<HTMLDivElement> {
  date?: string;
  readingKm?: number;
  /** km since the previous entry. */
  deltaKm?: number;
  note?: string;
}

/** Odometer log row: date, reading, delta since last entry and an optional note. */
export const OdometerLogRow = React.forwardRef<HTMLDivElement, OdometerLogRowProps>(function OdometerLogRow(
  { className, date = "Nov 28", readingKm = 61450, deltaKm = 412, note = "Highway trip to Kodaikanal", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="w-14 shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span>
      <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">{readingKm.toLocaleString()} km</span>
      <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-[10px] tabular-nums text-muted-foreground">+{deltaKm} km</span>
      {note && <span className="min-w-0 flex-1 break-words text-xs text-muted-foreground">{note}</span>}
    </div>
  );
});
