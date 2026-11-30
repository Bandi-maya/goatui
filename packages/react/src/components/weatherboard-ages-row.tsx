"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardAgesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ages entries, each with its count. */
  bands: WeatherboardAge[];
}

export interface WeatherboardAge {
  id: string;
  /** Age in days. */
  d: number;
  /** Notices at that age. */
  notices: number;
}

/** An ages row. A sheet for each age drawn larger for an older notice with the days and count under it, and a line in words (Ages 3 bands, 9 notices, oldest 14 d). Counts are props from the board, display only, nothing is advised. */
const WeatherboardAgesRow = React.forwardRef<HTMLDivElement, WeatherboardAgesRowProps>(({ bands, className, ...props }, ref) => {
  const total = bands.reduce((a, x) => a + x.notices, 0);
  const top = Math.max(0, ...bands.map((x) => x.d));
  const most = bands.find((x) => x.d === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{bands.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" style={{ width: `${Math.max(14, top ? (x.d / top) * 28 : 14)}px`, height: `${Math.max(14, top ? (x.d / top) * 28 : 14)}px` }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M5 3h14v18H5zM8 9h8M8 13h8" /></svg><span>{x.notices}</span><span>{x.d}{" d"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bands.length === 0 || !most || total === 0 ? "Ages none posted" : `Ages ${bands.length} ${bands.length === 1 ? "band" : "bands"}, ${total} ${total === 1 ? "notice" : "notices"}, oldest ${most.d} d`}</p>
    </div>
  );
});
WeatherboardAgesRow.displayName = "WeatherboardAgesRow";

export { WeatherboardAgesRow };
