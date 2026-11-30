"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalesTodayTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Sales so far, as text, for example 1,240. */
  total: string;
  /** Currency symbol. */
  currency?: string;
  /** Orders so far. */
  orders: number;
  /** Change against the same day last week, in percent. */
  changePercent: number;
  /** Sales by hour, oldest first. */
  hourly: readonly number[];
}

/** A daily sales tile. The total, order count, change against last week with a chevron and the words up or down, and bars for each hour. The last bar is the current hour and is marked Now. */
const SalesTodayTile = React.forwardRef<HTMLDivElement, SalesTodayTileProps>(({ total, currency = "$", orders, changePercent, hourly, className, ...props }, ref) => {
  const max = Math.max(1, ...hourly), up = changePercent >= 0;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sales today</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{currency}{total}</p>
      <p className="mt-1 flex items-center gap-1 text-sm text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={up ? "M4.5 12.5L10 7l5.5 5.5" : "M4.5 7.5L10 13l5.5-5.5"} /></svg><span className="font-semibold tabular-nums">{Math.abs(changePercent)}% {up ? "up" : "down"}</span><span className="text-muted-foreground">vs last week, {orders} orders</span></p>
      <div className="mt-3 flex h-16 items-end gap-1" role="img" aria-label={`Sales by hour, latest ${hourly[hourly.length - 1] ?? 0}`}>{hourly.map((h, i) => <span key={i} className={cn("flex-1 rounded-sm border-2 border-foreground", i === hourly.length - 1 ? "bg-foreground" : "bg-transparent")} style={{ height: `${Math.max(6, (h / max) * 100)}%` }} />)}</div>
      <p className="mt-1 text-right text-[10px] font-semibold text-muted-foreground">Now</p>
    </div>
  );
});
SalesTodayTile.displayName = "SalesTodayTile";

export { SalesTodayTile };
