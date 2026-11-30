"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallDistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kilometres between the tech and the door. */
  km: number;
  /** Kilometres the desk lists as its zone. */
  zoneKm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));

/** A tech distance row. A line from the zone edge to the door with a mark where the tech is and a line in words (Tech 4.2 km away, 5 km zone, or Tech 7 km away, 2 km outside the 5 km zone). The frame turns to the warning token outside the zone. Distances are props from the desk, nothing is advised. */
const DoorcallDistRow = React.forwardRef<HTMLDivElement, DoorcallDistRowProps>(({ km, zoneKm, className, ...props }, ref) => {
  const out = km > zoneKm;
  const span = Math.max(km, zoneKm, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[out ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-5 w-full"><span className="absolute inset-x-0 top-2 h-0 border-t-2 border-dashed border-foreground" /><span className="absolute top-0 h-5 w-2 rounded-md border-2 border-foreground bg-foreground" style={{ left: `${Math.max(0, Math.min(94, ((span - km) / span) * 100 - 3))}%` }} /><span className="absolute right-0 top-0 h-5 w-3 rounded-md border-2 border-foreground bg-card" /><span className="absolute -top-0.5 h-6 w-0.5 bg-foreground" style={{ left: `${((span - zoneKm) / span) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{out ? `Tech ${num(km)} km away, ${num(km - zoneKm)} km outside the ${num(zoneKm)} km zone` : `Tech ${num(km)} km away, ${num(zoneKm)} km zone`}</p>
    </div>
  );
});
DoorcallDistRow.displayName = "DoorcallDistRow";

export { DoorcallDistRow };
