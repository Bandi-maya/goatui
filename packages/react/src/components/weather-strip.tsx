"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherDay {
  /** e.g. "Mon". */
  label: string;
  /** e.g. "sun", "cloud", "rain". */
  sky: "sun" | "cloud" | "rain";
  high: number;
  low: number;
}

export interface DestinationWeatherStripProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  destination: string;
  unit?: "C" | "F";
  days: WeatherDay[];
}

const SKY: Record<WeatherDay["sky"], { label: string; glyph: React.ReactNode }> = {
  sun: { label: "Sunny", glyph: <circle cx="12" cy="12" r="4" /> },
  cloud: { label: "Cloudy", glyph: <path d="M7 18a4 4 0 1 1 .6-7.95A5 5 0 0 1 17 9a3.5 3.5 0 0 1 0 9H7z" /> },
  rain: { label: "Rain", glyph: <path d="M7 14a4 4 0 1 1 .6-7.95A5 5 0 0 1 17 5a3.5 3.5 0 0 1 0 9H7zm1 4-1 3m5-3-1 3m5-3-1 3" /> },
};

/** Destination weather strip: one column per day with sky glyph and hi/lo. */
const DestinationWeatherStrip = React.forwardRef<HTMLElement, DestinationWeatherStripProps>(
  ({ className, "aria-label": ariaLabel, destination, unit = "C", days, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{destination}</h2>
        <ol className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {days.map((d) => (
            <li
              key={d.label}
              aria-label={`${d.label}, ${SKY[d.sky].label}, high ${d.high}, low ${d.low} degrees ${unit === "C" ? "Celsius" : "Fahrenheit"}`}
              className="flex w-16 shrink-0 flex-col items-center gap-1 rounded-xl border border-border bg-card px-2 py-3"
            >
              <span className="text-xs font-medium text-muted-foreground">{d.label}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-warning">
                {SKY[d.sky].glyph}
              </svg>
              <span className="text-sm font-semibold tabular-nums text-foreground">{d.high}°</span>
              <span className="text-xs tabular-nums text-muted-foreground">{d.low}°</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
);
DestinationWeatherStrip.displayName = "DestinationWeatherStrip";

export { DestinationWeatherStrip };
