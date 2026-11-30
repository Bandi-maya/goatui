"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface ShelterCapacityTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  occupied?: number;
  capacity?: number;
  pets?: boolean;
}

/** Shelter capacity tile: how full an emergency shelter is, with a bar and a full or filling verdict. */
export const ShelterCapacityTile = React.forwardRef<HTMLDivElement, ShelterCapacityTileProps>(function ShelterCapacityTile(
  { className, name = "Riverside High School gym", occupied = 212, capacity = 300, pets = true, ...props }, ref
) {
  const pct = capacity > 0 ? Math.min(100, Math.round((occupied / capacity) * 100)) : 0;
  const full = occupied >= capacity;
  const tone = full ? "bg-destructive" : pct >= 85 ? "bg-warning" : "bg-success";
  const verdict = full ? "Full" : pct >= 85 ? "Filling fast" : "Space available";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{name}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{occupied} <span className="text-sm font-normal text-muted-foreground">of {capacity}</span></p>
      <div role="img" aria-label={`${pct} percent full`} className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-all duration-200 ease-out motion-reduce:transition-none", tone)} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{verdict}{pets ? " · Pets welcome" : " · No pets"}</p>
    </div>
  );
});
