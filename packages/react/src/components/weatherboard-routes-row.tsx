"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardRoutesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Routes entries, each with its count. */
  routes: WeatherboardRoute[];
}

export interface WeatherboardRoute {
  id: string;
  /** Route as written, such as 42. */
  label: string;
  /** Departures that day. */
  departures: number;
}

/** A routes row. A bus mark for each route with its departure count, the largest solid, and a line in words (Routes 3 routes, 16 departures, most 42). Counts are props from the board, display only, nothing is advised. */
const WeatherboardRoutesRow = React.forwardRef<HTMLDivElement, WeatherboardRoutesRowProps>(({ routes, className, ...props }, ref) => {
  const total = routes.reduce((a, x) => a + x.departures, 0);
  const top = Math.max(0, ...routes.map((x) => x.departures));
  const most = routes.find((x) => x.departures === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{routes.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 6h18v11H3zM3 12h18M7 20v-3M17 20v-3" /></svg><span>{x.departures}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{routes.length === 0 || !most || total === 0 ? "Routes none running" : `Routes ${routes.length} ${routes.length === 1 ? "route" : "routes"}, ${total} ${total === 1 ? "departure" : "departures"}, most ${most.label}`}</p>
    </div>
  );
});
WeatherboardRoutesRow.displayName = "WeatherboardRoutesRow";

export { WeatherboardRoutesRow };
