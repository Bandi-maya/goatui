"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoSunIcon, BentoCloudIcon, BentoRainIcon, BentoMoonIcon, BentoWindIcon, BentoLocationIcon } from "./bento-shared";

export interface WeatherHour {
  label: string;
  temp: number;
  icon?: React.ReactNode;
}

export interface WeatherDay {
  day: string;
  hi: number;
  lo: number;
  icon?: React.ReactNode;
}

export interface WeatherBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  place?: string;
  time?: string;
  temp?: number;
  conditionIcon?: React.ReactNode;
  condition?: string;
  hi?: number;
  lo?: number;
  wind?: string;
  rain?: string;
  feelsLike?: string;
  hours?: WeatherHour[];
  week?: WeatherDay[];
}

const DEFAULT_HOURS: WeatherHour[] = [
  { label: "Now", temp: 29, icon: <BentoCloudIcon size={14} /> },
  { label: "1 PM", temp: 30, icon: <BentoSunIcon size={14} /> },
  { label: "2 PM", temp: 31, icon: <BentoSunIcon size={14} /> },
  { label: "3 PM", temp: 30, icon: <BentoCloudIcon size={14} /> },
  { label: "4 PM", temp: 28, icon: <BentoRainIcon size={14} /> },
  { label: "5 PM", temp: 27, icon: <BentoRainIcon size={14} /> },
  { label: "6 PM", temp: 26, icon: <BentoMoonIcon size={14} /> },
];

const DEFAULT_WEEK: WeatherDay[] = [
  { day: "Mon", hi: 31, lo: 24, icon: <BentoSunIcon size={12} /> },
  { day: "Tue", hi: 30, lo: 24, icon: <BentoCloudIcon size={12} /> },
  { day: "Wed", hi: 28, lo: 23, icon: <BentoRainIcon size={12} /> },
  { day: "Thu", hi: 29, lo: 23, icon: <BentoRainIcon size={12} /> },
  { day: "Fri", hi: 31, lo: 24, icon: <BentoCloudIcon size={12} /> },
];

/** Weather bento: current conditions, hourly strip and a 5-day range row. */
const WeatherBento = React.forwardRef<HTMLElement, WeatherBentoProps>(
  (
    {
      place = "Kochi, Kerala",
      time = "12:45 PM",
      temp = 29,
      conditionIcon = <BentoCloudIcon size={30} className="text-primary" />,
      condition = "Humid, light rain",
      hi = 31,
      lo = 24,
      wind = "14 km/h",
      rain = "62%",
      feelsLike = "33°",
      hours = DEFAULT_HOURS,
      week = DEFAULT_WEEK,
      className,
      ...props
    },
    ref
  ) => {
    const weekMin = Math.min(...week.map((w) => w.lo));
    const weekMax = Math.max(...week.map((w) => w.hi));
    const span = weekMax - weekMin || 1;
    return (
      <section ref={ref} className={cn("w-full max-w-2xl select-none", className)} aria-label="Weather" {...props}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.1fr_1fr]">
          <div className={cn(BENTO_TILE, "flex flex-col p-4")}>
            <div className="flex items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-1 text-xs font-semibold text-foreground">
                <BentoLocationIcon size={13} className="shrink-0 text-primary" />
                <span className="truncate">{place}</span>
              </span>
              <span className="shrink-0 text-[10px] text-muted-foreground">{time}</span>
            </div>
            <div className="mt-3 flex items-center gap-4">
              <span className="text-5xl font-bold tabular-nums text-foreground">{temp}&deg;</span>
              <span className="flex flex-col gap-0.5">
                {conditionIcon}
                <span className="text-[11px] font-medium text-foreground">{condition}</span>
                <span className="text-[10px] tabular-nums text-muted-foreground">H:{hi}&deg; L:{lo}&deg;</span>
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3">
              <span className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1 text-[9px] uppercase tracking-wide text-muted-foreground">
                  <BentoWindIcon size={10} /> Wind
                </span>
                <span className="text-xs font-semibold tabular-nums text-foreground">{wind}</span>
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1 text-[9px] uppercase tracking-wide text-muted-foreground">
                  <BentoRainIcon size={10} /> Rain
                </span>
                <span className="text-xs font-semibold tabular-nums text-foreground">{rain}</span>
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[9px] uppercase tracking-wide text-muted-foreground">Feels like</span>
                <span className="text-xs font-semibold tabular-nums text-foreground">{feelsLike}</span>
              </span>
            </div>
          </div>
          <div className="grid grid-rows-2 gap-2">
            <div className={cn(BENTO_TILE, "flex min-h-0 flex-col p-3")}>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Next hours</span>
              <div className="mt-2 flex flex-1 items-start justify-between gap-1">
                {hours.map((h) => (
                  <span key={h.label} className="flex min-w-0 flex-col items-center gap-1">
                    <span className="text-[9px] text-muted-foreground">{h.label}</span>
                    <span className="text-foreground/80">{h.icon}</span>
                    <span className="text-[11px] font-semibold tabular-nums text-foreground">{h.temp}&deg;</span>
                  </span>
                ))}
              </div>
            </div>
            <div className={cn(BENTO_TILE, "flex min-h-0 flex-col p-3")}>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This week</span>
              <div className="mt-2 flex flex-1 flex-col justify-between gap-1">
                {week.map((w) => (
                  <span key={w.day} className="flex items-center gap-2 text-[11px]">
                    <span className="w-7 shrink-0 font-medium text-foreground">{w.day}</span>
                    <span className="shrink-0 text-foreground/70">{w.icon}</span>
                    <span className="shrink-0 tabular-nums text-muted-foreground">{w.lo}&deg;</span>
                    <span className="relative h-1 min-w-0 flex-1 rounded-full bg-muted">
                      <span
                        className="absolute h-full rounded-full bg-primary/60"
                        style={{ left: `${((w.lo - weekMin) / span) * 100}%`, right: `${((weekMax - w.hi) / span) * 100}%` }}
                      />
                    </span>
                    <span className="shrink-0 tabular-nums font-semibold text-foreground">{w.hi}&deg;</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
WeatherBento.displayName = "WeatherBento";

export { WeatherBento };
