"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardStopsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stops entries, each with its count. */
  stops: WeatherboardStop[];
}

export interface WeatherboardStop {
  id: string;
  /** Stop as written, such as Mill Lane. */
  label: string;
  /** Departures from that stop. */
  departures: number;
}

/** A stops row. A bar for each stop, drawn across and as long as its departures with the name beside it, the largest solid, and a line in words (Stops 3 stops, 12 departures, most Mill Lane). Counts are props from the board, display only, nothing is advised. */
const WeatherboardStopsRow = React.forwardRef<HTMLDivElement, WeatherboardStopsRowProps>(({ stops, className, ...props }, ref) => {
  const total = stops.reduce((a, x) => a + x.departures, 0);
  const top = Math.max(0, ...stops.map((x) => x.departures));
  const most = stops.find((x) => x.departures === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{stops.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="w-20 shrink-0 truncate">{x.label}</span><span className={cn("block h-4 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(8, top ? (x.departures / top) * 60 : 8)}%` }} /><span className="ml-auto">{x.departures}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{stops.length === 0 || !most || total === 0 ? "Stops none running" : `Stops ${stops.length} ${stops.length === 1 ? "stop" : "stops"}, ${total} ${total === 1 ? "departure" : "departures"}, most ${most.label}`}</p>
    </div>
  );
});
WeatherboardStopsRow.displayName = "WeatherboardStopsRow";

export { WeatherboardStopsRow };
