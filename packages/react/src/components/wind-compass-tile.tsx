"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardinal } from "../lib/wx-utils";

export interface WindCompassTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  speed: number;
  /** Bearing the wind blows from, in degrees. */
  direction: number;
  unit?: "km/h" | "mph" | "m/s";
  gust?: number;
}

/** Wind speed with a compass. The arrow points where the wind blows to. The direction is also written as "from NW". */
const WindCompassTile = React.forwardRef<HTMLDivElement, WindCompassTileProps>(({ speed, direction, unit = "km/h", gust, className, ...props }, ref) => {
  const from = cardinal(direction);
  return (
    <div ref={ref} role="group" aria-label={`Wind ${Math.round(speed)} ${unit} from ${from}${gust !== undefined ? `, gusts ${Math.round(gust)} ${unit}` : ""}`} className={cn("flex w-full max-w-[320px] items-center gap-4 rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div aria-hidden="true" className="relative grid size-20 shrink-0 place-items-center rounded-full border border-border text-[10px] font-bold text-muted-foreground">
        <span className="absolute top-0.5">N</span><span className="absolute bottom-0.5">S</span><span className="absolute left-1.5">W</span><span className="absolute right-1.5">E</span>
        <span className="block h-12 w-0.5 rounded-full bg-primary" style={{ transform: `rotate(${direction + 180}deg)` }}>
          <span className="absolute -top-0.5 left-1/2 -ml-1 size-2 rotate-45 border-l-2 border-t-2 border-primary" style={{ transformOrigin: "center" }} />
        </span>
      </div>
      <div>
        <p className="text-sm text-muted-foreground">Wind</p>
        <p className="text-2xl font-semibold tabular-nums">{Math.round(speed)} <span className="text-sm font-medium">{unit}</span></p>
        <p className="text-sm">From {from}</p>
        {gust !== undefined ? <p className="text-xs text-muted-foreground">Gusts {Math.round(gust)} {unit}</p> : null}
      </div>
    </div>
  );
});
WindCompassTile.displayName = "WindCompassTile";

export { WindCompassTile };
