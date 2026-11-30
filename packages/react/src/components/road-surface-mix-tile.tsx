"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RoadSurfaceMixTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tarmacPct?: number;
  gravelPct?: number;
  cobblesPct?: number;
  advice?: string;
}

/** Road surface mix tile: share of tarmac, gravel and cobbles on a route, with tyre advice. */
export const RoadSurfaceMixTile = React.forwardRef<HTMLDivElement, RoadSurfaceMixTileProps>(function RoadSurfaceMixTile(
  { className, tarmacPct = 82, gravelPct = 14, cobblesPct = 4, advice = "28 mm tyres or wider recommended", ...props }, ref
) {
  const parts: [string, number, string][] = [
    ["Tarmac", tarmacPct, "bg-primary"],
    ["Gravel", gravelPct, "bg-warning"],
    ["Cobbles", cobblesPct, "bg-destructive"],
  ];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="text-sm font-medium text-foreground">Road surface</p>
      <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label={parts.map(([n, v]) => `${v}% ${n.toLowerCase()}`).join(", ")}>
        {parts.map(([n, v, c]) => <div key={n} className={cn("h-full", c)} style={{ width: `${v}%` }} />)}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums text-foreground">
        {parts.map(([n, v]) => <span key={n}>{n} {v}%</span>)}
      </div>
      <p className="mt-1.5 break-words text-xs text-muted-foreground">{advice}</p>
    </div>
  );
});
