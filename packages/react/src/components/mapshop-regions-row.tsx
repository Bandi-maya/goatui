"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopRegionsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Regions with the maps in stock. */
  regions: MapshopRegion[];
}

export interface MapshopRegion {
  id: string;
  /** Region as written, such as Wales. */
  label: string;
  /** Maps in stock. */
  maps: number;
}

/** A maps by region row. A block for each region whose width follows its share of the maps, with the name and count in it and the largest solid, and a line in words (Regions 3, 30 maps, most Wales). Counts are props from the counter, display only, nothing is advised. */
const MapshopRegionsRow = React.forwardRef<HTMLDivElement, MapshopRegionsRowProps>(({ regions, className, ...props }, ref) => {
  const total = regions.reduce((a, r) => a + r.maps, 0);
  const top = Math.max(0, ...regions.map((r) => r.maps));
  const most = regions.find((r) => r.maps === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-1 text-xs font-bold tabular-nums">{regions.map((r) => (<li key={r.id} className={cn("flex min-w-0 flex-col rounded-md border-2 border-foreground px-1.5 py-2", r === most ? "bg-foreground text-background" : "bg-card text-foreground")} style={{ flexGrow: Math.max(1, r.maps), flexBasis: 0 }}><span className="truncate">{r.label}</span><span className="text-base">{r.maps}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{regions.length === 0 || !most || total === 0 ? "Regions none in stock" : `Regions ${regions.length}, ${total} ${total === 1 ? "map" : "maps"}, most ${most.label}`}</p>
    </div>
  );
});
MapshopRegionsRow.displayName = "MapshopRegionsRow";

export { MapshopRegionsRow };
