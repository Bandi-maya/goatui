"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, deg, focusRing } from "../lib/wx-utils";

export interface HourlyPrecipEntry {
  label: string;
  temperature: number;
  /** Chance of precipitation, 0 to 100. */
  chance: number;
}

export interface HourlyPrecipStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  hours: readonly HourlyPrecipEntry[];
}

/** Scrollable hourly strip. Each hour has a temperature and a precipitation bar with the percentage written. */
const HourlyPrecipStrip = React.forwardRef<HTMLDivElement, HourlyPrecipStripProps>(({ hours, className, ...props }, ref) => (
  <div ref={ref} role="region" tabIndex={0} aria-label="Hourly forecast" className={cn("w-full max-w-[460px] overflow-x-auto rounded-2xl border border-border bg-card p-3 text-card-foreground", focusRing, className)} {...props}>
    <ul className="m-0 flex list-none gap-1 p-0">
      {hours.map((h) => {
        const c = clamp(Math.round(h.chance), 0, 100);
        return (
          <li key={h.label} aria-label={`${h.label}, ${deg(h.temperature)}, ${c}% chance of precipitation`} className="flex min-w-[52px] flex-col items-center gap-1 text-sm">
            <span className="text-xs text-muted-foreground">{h.label}</span>
            <span className="font-semibold tabular-nums">{deg(h.temperature)}</span>
            <span aria-hidden="true" className="flex h-12 w-3 items-end overflow-hidden rounded-full bg-secondary">
              <span className="w-full rounded-full bg-info" style={{ height: `${c}%` }} />
            </span>
            <span aria-hidden="true" className="text-xs tabular-nums text-muted-foreground">{c}%</span>
          </li>
        );
      })}
    </ul>
  </div>
));
HourlyPrecipStrip.displayName = "HourlyPrecipStrip";

export { HourlyPrecipStrip };
