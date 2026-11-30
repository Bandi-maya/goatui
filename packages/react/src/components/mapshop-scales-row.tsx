"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopScalesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Map scales with the maps in stock. */
  scales: MapshopScale[];
}

export interface MapshopScale {
  id: string;
  /** Scale as written, such as 1:25 000. */
  label: string;
  /** Maps in stock. */
  maps: number;
}

/** A map scales row. A line for each scale ratio with a bar on a ruler of ticks sized to the maps in stock and the count, and a line in words (Scales 3, 24 maps, most 1:25 000). Counts are props from the counter, display only, nothing is advised. */
const MapshopScalesRow = React.forwardRef<HTMLDivElement, MapshopScalesRowProps>(({ scales, className, ...props }, ref) => {
  const total = scales.reduce((a, s) => a + s.maps, 0);
  const top = Math.max(0, ...scales.map((s) => s.maps));
  const most = scales.find((s) => s.maps === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground">{scales.map((s) => (<li key={s.id} className="flex items-center gap-2"><span className="w-20 shrink-0">{s.label}</span><span className="flex flex-1 flex-col gap-0.5"><span className="block h-2.5 rounded-sm bg-foreground" style={{ width: `${top === 0 ? 0 : (s.maps / top) * 100}%` }} /><span className="flex justify-between">{Array.from({ length: 11 }, (_, i) => (<span key={i} className={cn("block w-0.5 bg-foreground", i % 5 === 0 ? "h-2" : "h-1")} />))}</span></span><span className="w-6 shrink-0 text-right">{s.maps}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{scales.length === 0 || !most || total === 0 ? "Scales none in stock" : `Scales ${scales.length}, ${total} ${total === 1 ? "map" : "maps"}, most ${most.label}`}</p>
    </div>
  );
});
MapshopScalesRow.displayName = "MapshopScalesRow";

export { MapshopScalesRow };
