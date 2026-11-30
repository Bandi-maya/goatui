"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopUpdatesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Correction notes applied. */
  applied: number;
  /** Correction notes logged. */
  logged: number;
}


/** A chart corrections row. A ring filled to the share of logged notes that are applied with the applied count in the middle, and a line in words (Updates 9 of 12 notes applied). Counts are props from the counter, display only, nothing is advised and no chart is called up to date. */
const MapshopUpdatesRow = React.forwardRef<HTMLDivElement, MapshopUpdatesRowProps>(({ applied, logged, className, ...props }, ref) => {
  const pct = logged <= 0 ? 0 : Math.min(1, Math.max(0, applied / logged));
  const c = 2 * Math.PI * 16;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-3 text-foreground">
        <svg viewBox="0 0 40 40" className="h-16 w-16 shrink-0 -rotate-90" fill="none" strokeWidth="5"><circle cx="20" cy="20" r="16" className="stroke-border" /><circle cx="20" cy="20" r="16" className="stroke-foreground" strokeDasharray={`${c * pct} ${c}`} /></svg>
        <span className="text-2xl font-bold tabular-nums">{applied}<span className="text-base font-semibold">{` / ${logged}`}</span></span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Updates ${applied} of ${logged} ${logged === 1 ? "note" : "notes"} applied`}</p>
    </div>
  );
});
MapshopUpdatesRow.displayName = "MapshopUpdatesRow";

export { MapshopUpdatesRow };
