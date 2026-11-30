"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StationLoadBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  station: string;
  /** Tickets open at this station. */
  open: number;
  /** Tickets the station can hold at a good pace. */
  capacity: number;
}

/** A prep station load bar. Segments equal the capacity and fill with open tickets. A word says Light, Busy, Full or Over capacity, with the count, and extra tickets past capacity show as plus marks so overload reads without colour. */
const StationLoadBar = React.forwardRef<HTMLDivElement, StationLoadBarProps>(({ station, open, capacity, className, ...props }, ref) => {
  const r = open / Math.max(1, capacity), word = open > capacity ? "Over capacity" : r >= 1 ? "Full" : r >= 0.6 ? "Busy" : "Light";
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{station}</p><p className="text-xs font-semibold text-foreground">{word}, {open} of {capacity}</p></div>
      <div role="meter" aria-label={`${station} load`} aria-valuemin={0} aria-valuemax={capacity} aria-valuenow={Math.min(open, capacity)} aria-valuetext={`${open} of ${capacity}, ${word}`} className="mt-2 flex gap-1">{Array.from({ length: capacity }, (_, i) => <span key={i} aria-hidden className={cn("h-4 flex-1 rounded-sm border-2 border-foreground transition-colors duration-200 motion-reduce:transition-none", i < open ? "bg-foreground" : "border-dashed")} />)}{open > capacity && <span className="flex h-4 items-center rounded-sm bg-foreground px-1 text-[10px] font-semibold text-background">+{open - capacity}</span>}</div>
    </div>
  );
});
StationLoadBar.displayName = "StationLoadBar";

export { StationLoadBar };
