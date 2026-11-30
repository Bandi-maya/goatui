"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ElevationPoint {
  km: number;
  metres: number;
}

export interface RouteElevationProfileStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  points?: ElevationPoint[];
}

const DEMO: ElevationPoint[] = [
  { km: 0, metres: 12 }, { km: 10, metres: 40 }, { km: 20, metres: 95 }, { km: 30, metres: 210 },
  { km: 40, metres: 330 }, { km: 50, metres: 180 }, { km: 60, metres: 90 }, { km: 70, metres: 45 }, { km: 78, metres: 12 },
];

/** Route elevation profile strip: height along the route as filled bars with total climb. */
export const RouteElevationProfileStrip = React.forwardRef<HTMLDivElement, RouteElevationProfileStripProps>(function RouteElevationProfileStrip(
  { className, points = DEMO, ...props }, ref
) {
  const max = Math.max(1, ...points.map((p) => p.metres));
  const climb = points.reduce((s, p, i) => (i > 0 && p.metres > points[i - 1].metres ? s + p.metres - points[i - 1].metres : s), 0);
  const total = points.length ? points[points.length - 1].km : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium text-foreground">Elevation</p>
        <p className="text-xs tabular-nums text-muted-foreground"><span className="font-semibold text-foreground">{climb} m</span> climbing · {total} km</p>
      </div>
      <div className="mt-2 flex h-16 items-end gap-0.5" role="img" aria-label={`Elevation profile, ${climb} metres of climbing over ${total} kilometres, high point ${max} metres`}>
        {points.map((p) => (
          <div key={p.km} className="flex-1 rounded-t-sm bg-primary/70" style={{ height: `${Math.max(4, (p.metres / max) * 100)}%` }} />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground"><span>0 km</span><span>{total} km</span></div>
    </div>
  );
});
