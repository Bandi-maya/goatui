"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeZoneRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Zones on the map. */
  zones: DispatchbikeZone[];
}

export interface DispatchbikeZone {
  id: string;
  /** Zone as written. */
  label: string;
  /** Jobs waiting in the zone. */
  jobs: number;
  /** Riders in the zone. */
  riders: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A zone cover row. One cell per zone with the jobs and the riders, a dashed outline and a cross when jobs wait and no rider is in the zone, and a line in words (1 of 3 zones without a rider, or All 3 zones covered). Zones are props from the desk, nothing is moved. */
const DispatchbikeZoneRow = React.forwardRef<HTMLDivElement, DispatchbikeZoneRowProps>(({ zones, className, ...props }, ref) => {
  const bare = zones.filter((z) => z.jobs > 0 && z.riders === 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="grid grid-cols-3 gap-2">{zones.map((z) => { const b = z.jobs > 0 && z.riders === 0; return (
        <div key={z.id} className={cn("rounded-md border-2 bg-card p-2", b ? "border-dashed border-warning" : "border-border")}>
          <p className="text-xs text-muted-foreground">{z.label}</p>
          <p className="text-sm font-semibold text-foreground">{plural(z.jobs, "job")}</p>
          <p className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{b ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{plural(z.riders, "rider")}</p>
        </div>); })}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bare === 0 ? `All ${plural(zones.length, "zone")} covered` : `${bare} of ${zones.length} zones without a rider`}</p>
    </div>
  );
});
DispatchbikeZoneRow.displayName = "DispatchbikeZoneRow";

export { DispatchbikeZoneRow };
