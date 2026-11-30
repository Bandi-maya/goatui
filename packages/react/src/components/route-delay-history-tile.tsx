"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface RouteDelayHistoryTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  route?: string;
  /** Average delay in minutes for each of the last days, oldest first. */
  delays?: number[];
  dayLabels?: string[];
}

/** Route delay history tile: average delay per day for the last week as small bars, with the weekly average. */
export const RouteDelayHistoryTile = React.forwardRef<HTMLDivElement, RouteDelayHistoryTileProps>(function RouteDelayHistoryTile(
  { className, route = "Route 42", delays = [2, 3, 1, 6, 9, 4, 2], dayLabels = ["M", "T", "W", "T", "F", "S", "S"], ...props }, ref
) {
  const max = Math.max(1, ...delays);
  const avg = delays.length ? delays.reduce((a, b) => a + b, 0) / delays.length : 0;
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="break-words text-sm font-medium text-foreground">{route}</p>
        <p className={cn("shrink-0 text-xs font-medium tabular-nums", avg >= 5 ? "text-destructive" : avg >= 3 ? "text-warning" : "text-success")}>Avg {avg.toFixed(1)} min late</p>
      </div>
      <ul className="mt-3 flex h-16 list-none items-end gap-1.5 p-0">
        {delays.map((d, i) => (
          <li key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span role="img" aria-label={`${dayLabels[i] ?? i + 1}: ${d} minutes late`} className={cn("w-full rounded-sm", d >= 5 ? "bg-destructive" : d >= 3 ? "bg-warning" : "bg-success")} style={{ height: `${Math.max(6, (d / max) * 100)}%` }} />
          </li>
        ))}
      </ul>
      <div className="mt-1 flex gap-1.5">
        {delays.map((_, i) => <span key={i} className="flex-1 text-center text-[10px] text-muted-foreground">{dayLabels[i] ?? ""}</span>)}
      </div>
    </div>
  );
});
