"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopSurveysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Maps with the year of their survey. */
  maps: MapshopSurvey[];
}

export interface MapshopSurvey {
  id: string;
  /** Map as written. */
  label: string;
  /** Year of the survey. */
  year: number;
}

/** A survey years row. A timeline from the oldest to the newest survey year with a square at each map and the two end years written under it, and a line in words (Surveys 4 maps, 1998 to 2021, newest Wales). Years are props from the counter, display only, nothing is advised and no map is called out of date. */
const MapshopSurveysRow = React.forwardRef<HTMLDivElement, MapshopSurveysRowProps>(({ maps, className, ...props }, ref) => {
  const years = maps.map((m) => m.year);
  const lo = Math.min(...years);
  const hi = Math.max(...years);
  const newest = maps.find((m) => m.year === hi);
  const at = (y: number) => (hi === lo ? 50 : ((y - lo) / (hi - lo)) * 100);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      {maps.length === 0 || !newest ? null : (
        <div aria-hidden className="px-2 text-xs font-bold tabular-nums text-foreground">
          <div className="relative h-5"><span className="absolute inset-x-0 top-1/2 block h-0.5 bg-foreground" />{maps.map((m) => (<span key={m.id} className={cn("absolute top-0.5 block h-4 w-4 -translate-x-1/2 rounded-sm border-2 border-foreground", m === newest ? "bg-foreground" : "bg-card")} style={{ left: `${at(m.year)}%` }} />))}</div>
          <div className="mt-1 flex justify-between"><span>{lo}</span><span>{hi}</span></div>
        </div>
      )}
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{maps.length === 0 || !newest ? "Surveys none listed" : `Surveys ${maps.length} ${maps.length === 1 ? "map" : "maps"}, ${lo} to ${hi}, newest ${newest.label}`}</p>
    </div>
  );
});
MapshopSurveysRow.displayName = "MapshopSurveysRow";

export { MapshopSurveysRow };
