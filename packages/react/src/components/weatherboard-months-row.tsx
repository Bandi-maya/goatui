"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardMonthsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Months entries, each with its count. */
  months: WeatherboardMonth[];
}

export interface WeatherboardMonth {
  id: string;
  /** Month as written, such as May. */
  label: string;
  /** Events listed that month. */
  events: number;
}

/** A months row. A bar for each month as tall as its events with the month under it, the busiest solid, and a line in words (Months 4 months, 11 events, busiest May). Counts are props from the board, display only, nothing is advised. */
const WeatherboardMonthsRow = React.forwardRef<HTMLDivElement, WeatherboardMonthsRowProps>(({ months, className, ...props }, ref) => {
  const total = months.reduce((a, x) => a + x.events, 0);
  const top = Math.max(0, ...months.map((x) => x.events));
  const most = months.find((x) => x.events === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-1.5 text-xs font-bold tabular-nums text-foreground">{months.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><span>{x.events}</span><span className={cn("block w-6 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(6, top ? (x.events / top) * 56 : 6)}px` }} /><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{months.length === 0 || !most || total === 0 ? "Months none listed" : `Months ${months.length} ${months.length === 1 ? "month" : "months"}, ${total} ${total === 1 ? "event" : "events"}, busiest ${most.label}`}</p>
    </div>
  );
});
WeatherboardMonthsRow.displayName = "WeatherboardMonthsRow";

export { WeatherboardMonthsRow };
