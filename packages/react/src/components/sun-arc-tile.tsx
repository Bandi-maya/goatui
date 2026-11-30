"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, toMinutes } from "../lib/wx-utils";

export interface SunArcTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** 24 hour "HH:MM". */
  sunrise: string;
  sunset: string;
  /** Current local time as "HH:MM". */
  now: string;
}

/** Sunrise and sunset on an arc with the sun at the current time. State is written: before sunrise, sun is up, or sun has set. */
const SunArcTile = React.forwardRef<HTMLDivElement, SunArcTileProps>(({ sunrise, sunset, now, className, ...props }, ref) => {
  const a = toMinutes(sunrise), b = toMinutes(sunset), n = toMinutes(now);
  const ok = !Number.isNaN(a + b + n) && b > a;
  const t = ok ? clamp((n - a) / (b - a), 0, 1) : 0;
  const state = !ok ? "" : n < a ? "Before sunrise" : n > b ? "Sun has set" : "Sun is up";
  const len = ok ? b - a : 0;
  const x = 10 + t * 180, y = 90 - Math.sin(t * Math.PI) * 80;
  return (
    <div ref={ref} role="group" aria-label={`Sunrise ${sunrise}, sunset ${sunset}${state ? `, ${state.toLowerCase()}` : ""}`} className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <svg aria-hidden="true" viewBox="0 0 200 100" className="w-full">
        <path d="M10 90 A90 80 0 0 1 190 90" fill="none" className="stroke-border" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="0" y1="90" x2="200" y2="90" className="stroke-border" strokeWidth="1" />
        {ok ? <circle cx={x} cy={y} r="7" className="fill-warning" /> : null}
      </svg>
      <div className="flex justify-between text-sm tabular-nums"><span>Sunrise {sunrise}</span><span>Sunset {sunset}</span></div>
      {ok ? <p className="mt-1 text-xs text-muted-foreground">{state} · {Math.floor(len / 60)} h {len % 60} m of daylight</p> : null}
    </div>
  );
});
SunArcTile.displayName = "SunArcTile";

export { SunArcTile };
