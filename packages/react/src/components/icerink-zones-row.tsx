"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkZonesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rink zones and skater counts. */
  zones: IcerinkZone[];
}

export interface IcerinkZone {
  id: string;
  /** Zone as written. */
  label: string;
  /** Skaters in the zone. */
  count: number;
}

/** A rink zones row. One line for each zone with a bar sized by its skater count and the count at the right, and a line in words (Zones North 12, Centre 20, South 8, 40 on ice, busiest Centre). Counts are props from the desk, nothing is advised. */
const IcerinkZonesRow = React.forwardRef<HTMLDivElement, IcerinkZonesRowProps>(({ zones, className, ...props }, ref) => {
  const max = Math.max(1, ...zones.map((z) => z.count));
  const total = zones.reduce((a, z) => a + z.count, 0);
  const top = zones.reduce((a, z) => (z.count > a.count ? z : a), zones[0]);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{zones.map((z) => (<li key={z.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-14 shrink-0">{z.label}</span><span className="relative h-3 flex-1 rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(z.count / max) * 100}%` }} /></span><span className="w-8 text-right tabular-nums">{z.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!top ? "Zones none" : `Zones ${zones.map((z) => `${z.label} ${z.count}`).join(", ")}, ${total} on ice, busiest ${top.label}`}</p>
    </div>
  );
});
IcerinkZonesRow.displayName = "IcerinkZonesRow";

export { IcerinkZonesRow };
