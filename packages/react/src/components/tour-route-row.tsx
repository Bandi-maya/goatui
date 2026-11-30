"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RouteDay {
  id: string;
  /** Day label, for example Day 1. */
  day: string;
  from: string;
  to: string;
  /** Distance for the day. */
  distance: number;
}

export interface TourRouteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days of the tour. */
  days: RouteDay[];
  /** Distance unit text. Defaults to km. */
  unit?: string;
}

/** A route and daily distance row. Each day as from and to with its distance, a plain bar per day against the longest day, and a total in words (5 days, 312 km). Days and distances are props. */
const TourRouteRow = React.forwardRef<HTMLDivElement, TourRouteRowProps>(({ days, unit = "km", className, ...props }, ref) => {
  const max = Math.max(...days.map((d) => d.distance), 1);
  const total = days.reduce((a, d) => a + d.distance, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p role="status" className="mb-1 text-sm font-semibold text-foreground">{days.length} {days.length === 1 ? "day" : "days"}, {total} {unit}</p>
      <ul className="flex flex-col gap-2">
        {days.map((d) => (
          <li key={d.id} className="text-xs">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3"><span className="break-words font-semibold text-foreground">{d.day}, {d.from} to {d.to}</span><span className="font-semibold text-foreground">{d.distance} {unit}</span></div>
            <div aria-hidden className="mt-1 h-2 w-full rounded-md border-2 border-border"><div className="h-full rounded-sm bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${(d.distance / max) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
});
TourRouteRow.displayName = "TourRouteRow";

export { TourRouteRow };
