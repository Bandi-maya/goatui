"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BusyHour {
  hour: string;
  /** 0-100 how busy. */
  load: number;
}

export interface BusyHoursStripTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  day?: string;
  hours?: BusyHour[];
}

const DEMO: BusyHour[] = [
  { hour: "10", load: 25 }, { hour: "11", load: 40 }, { hour: "12", load: 55 }, { hour: "1", load: 35 },
  { hour: "2", load: 20 }, { hour: "3", load: 30 }, { hour: "4", load: 70 }, { hour: "5", load: 95 }, { hour: "6", load: 85 },
];

/** Busy hours strip tile: hourly shop load so walk-ins can pick the quietest time. */
export const BusyHoursStripTile = React.forwardRef<HTMLDivElement, BusyHoursStripTileProps>(function BusyHoursStripTile(
  { className, day = "Saturday", hours = DEMO, ...props }, ref
) {
  const quiet = hours.reduce((a, b) => (b.load < a.load ? b : a), hours[0]);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium text-foreground">{day} walk-ins</p>
        <p className="text-xs text-muted-foreground">Quietest around <span className="font-semibold tabular-nums text-success">{quiet?.hour}</span></p>
      </div>
      <div className="mt-2 flex h-16 items-end gap-1" role="img" aria-label={`Busy hours on ${day}, quietest around ${quiet?.hour}`}>
        {hours.map((h) => (
          <div key={h.hour} className="flex flex-1 flex-col items-center gap-1">
            <div className={cn("w-full rounded-sm", h.load >= 80 ? "bg-destructive" : h.load >= 50 ? "bg-warning" : "bg-success")} style={{ height: `${Math.max(6, h.load) * 0.5}px` }} />
            <span className="text-[9px] tabular-nums text-muted-foreground">{h.hour}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
