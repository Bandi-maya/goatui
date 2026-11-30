"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/health-utils";

export interface ForecastDay {
  label: string;
  high: number;
  low: number;
  /** A short glyph or element for the sky, for example a sun or cloud. */
  icon: React.ReactNode;
  /** Chance of rain, 0 to 100. */
  rain?: number;
}

export interface ForecastStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  days: readonly ForecastDay[];
  selected?: number;
  defaultSelected?: number;
  onSelectedChange?: (index: number) => void;
  unit?: string;
}

/** A row of daily forecasts. The temperature bars share one scale. Pick a day to see its detail. */
const ForecastStrip = React.forwardRef<HTMLDivElement, ForecastStripProps>(({ days, selected, defaultSelected = 0, onSelectedChange, unit = "°", className, ...props }, ref) => {
  const [sel, setSel] = useControllable(selected, defaultSelected, onSelectedChange);
  const lo = Math.min(...days.map((d) => d.low));
  const hi = Math.max(...days.map((d) => d.high));
  const span = Math.max(1, hi - lo);
  const cur = days[sel];
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[460px]", className)} {...props}>
      <div role="group" aria-label="Forecast" className="flex gap-1">
        {days.map((d, i) => (
          <button
            key={d.label}
            type="button"
            aria-pressed={i === sel}
            aria-label={`${d.label}, high ${d.high}${unit}, low ${d.low}${unit}`}
            onClick={() => setSel(i)}
            className={cn("flex min-h-11 flex-1 flex-col items-center gap-1 rounded-xl px-1 py-2 transition-colors", focusRing, i === sel ? "bg-muted" : "hover:bg-muted/50")}
          >
            <span className="text-[11px] font-medium text-muted-foreground">{d.label}</span>
            <span aria-hidden="true" className="text-lg leading-none">{d.icon}</span>
            <span className="relative my-1 h-16 w-1.5 rounded-full bg-secondary" aria-hidden="true">
              <i className="absolute inset-x-0 rounded-full bg-primary" style={{ bottom: `${((d.low - lo) / span) * 100}%`, top: `${((hi - d.high) / span) * 100}%` }} />
            </span>
            <span className="text-xs font-semibold tabular-nums">{d.high}{unit}</span>
            <span className="text-[11px] tabular-nums text-muted-foreground">{d.low}{unit}</span>
          </button>
        ))}
      </div>
      {cur ? (
        <p role="status" className="mt-2 text-xs text-muted-foreground">
          {cur.label}: high {cur.high}{unit}, low {cur.low}{unit}{cur.rain !== undefined ? `, ${cur.rain}% chance of rain` : ""}
        </p>
      ) : null}
    </div>
  );
});
ForecastStrip.displayName = "ForecastStrip";

export { ForecastStrip };
