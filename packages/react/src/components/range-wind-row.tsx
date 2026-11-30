"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeWindRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wind speed in km/h, from the parent. */
  speed: number;
  /** Direction the wind comes from, in degrees (0 is north). */
  fromDegrees: number;
  /** Gust speed in km/h. */
  gust?: number;
  /** Reading time as written, for example 10:15. */
  readAt?: string;
  /** Note from the range, as written. */
  note?: string;
}

const POINTS = ["north", "north east", "east", "south east", "south", "south west", "west", "north west"];

/** A wind note row. An arrow turned to show where the wind blows to, the speed in large type, the direction it comes from in words (from the west), gusts, the reading time and the range's own note. Readings are props, nothing is advised. */
const RangeWindRow = React.forwardRef<HTMLDivElement, RangeWindRowProps>(({ speed, fromDegrees, gust, readAt, note, className, ...props }, ref) => {
  const from = POINTS[Math.round((((fromDegrees % 360) + 360) % 360) / 45) % 8];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex items-center gap-4">
        <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-foreground"><svg viewBox="0 0 20 20" className="h-6 w-6 text-foreground transition-transform duration-200 ease-out" style={{ transform: `rotate(${fromDegrees + 180}deg)` }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 17V3M5 8l5-5 5 5" /></svg></span>
        <div><p className="text-2xl font-semibold text-foreground">{speed} km/h</p><p className="text-xs text-muted-foreground">From the {from}{gust !== undefined ? `, gusts ${gust} km/h` : ""}</p></div>
      </div>
      {note && <p className="mt-2 break-words text-sm text-foreground">{note}</p>}
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Wind ${speed} km/h from the ${from}${readAt ? `, read at ${readAt}` : ""}`}</p>
    </div>
  );
});
RangeWindRow.displayName = "RangeWindRow";

export { RangeWindRow };
