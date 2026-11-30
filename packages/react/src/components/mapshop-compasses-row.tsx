"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopCompassesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Compass types with the compasses in stock. */
  types: MapshopCompass[];
}

export interface MapshopCompass {
  id: string;
  /** Type as written, such as Baseplate. */
  label: string;
  /** Compasses in stock. */
  compasses: number;
}

/** A compasses row. A card for each type with a small compass face, the name and the count, the best stocked solid, and a line in words (Compasses 2 types, 15 compasses, most Baseplate). Counts are props from the counter, display only, nothing is advised. */
const MapshopCompassesRow = React.forwardRef<HTMLDivElement, MapshopCompassesRowProps>(({ types, className, ...props }, ref) => {
  const total = types.reduce((a, t) => a + t.compasses, 0);
  const top = Math.max(0, ...types.map((t) => t.compasses));
  const most = types.find((t) => t.compasses === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-2 text-xs font-bold tabular-nums">{types.map((t) => (<li key={t.id} className={cn("flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1.5", t === most ? "bg-foreground text-background" : "bg-card text-foreground")}><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 5l3 7h-6z" fill="currentColor" /></svg><span className="flex min-w-0 flex-col"><span className="truncate">{t.label}</span><span className="text-base">{t.compasses}</span></span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{types.length === 0 || !most || total === 0 ? "Compasses none in stock" : `Compasses ${types.length} ${types.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "compass" : "compasses"}, most ${most.label}`}</p>
    </div>
  );
});
MapshopCompassesRow.displayName = "MapshopCompassesRow";

export { MapshopCompassesRow };
