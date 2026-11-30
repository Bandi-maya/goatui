"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours entries, each with its count. */
  hours: WeatherboardHour[];
}

export interface WeatherboardHour {
  id: string;
  /** Hour as written, such as 8:00. */
  label: string;
  /** Departures in that hour. */
  departures: number;
}

/** An hours row. A bar for each hour as tall as its departures with the hour under it, the busiest solid, and a line in words (Hours 4 hours, 14 departures, busiest 8:00). Counts are props from the board, display only, nothing is advised. */
const WeatherboardHoursRow = React.forwardRef<HTMLDivElement, WeatherboardHoursRowProps>(({ hours, className, ...props }, ref) => {
  const total = hours.reduce((a, x) => a + x.departures, 0);
  const top = Math.max(0, ...hours.map((x) => x.departures));
  const most = hours.find((x) => x.departures === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-1.5 text-xs font-bold tabular-nums text-foreground">{hours.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><span>{x.departures}</span><span className={cn("block w-6 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(6, top ? (x.departures / top) * 56 : 6)}px` }} /><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{hours.length === 0 || !most || total === 0 ? "Hours none running" : `Hours ${hours.length} ${hours.length === 1 ? "hour" : "hours"}, ${total} ${total === 1 ? "departure" : "departures"}, busiest ${most.label}`}</p>
    </div>
  );
});
WeatherboardHoursRow.displayName = "WeatherboardHoursRow";

export { WeatherboardHoursRow };
