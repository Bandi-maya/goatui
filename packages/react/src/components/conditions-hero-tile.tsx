"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { deg } from "../lib/wx-utils";

export interface ConditionsHeroTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  location: string;
  temperature: number;
  condition: string;
  unit?: "C" | "F";
  high?: number;
  low?: number;
  feelsLike?: number;
  icon?: React.ReactNode;
}

/** Big current-conditions tile: temperature, condition in words, high, low and feels-like. */
const ConditionsHeroTile = React.forwardRef<HTMLElement, ConditionsHeroTileProps>(({ location, temperature, condition, unit = "C", high, low, feelsLike, icon, className, ...props }, ref) => (
  <section ref={ref} aria-label={`Current conditions in ${location}`} className={cn("w-full max-w-[360px] rounded-3xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
    <p className="text-sm font-medium text-muted-foreground">{location}</p>
    <div className="mt-1 flex items-center justify-between gap-3">
      <p className="text-6xl font-semibold tabular-nums tracking-tight" aria-label={`${Math.round(temperature)} degrees ${unit === "C" ? "Celsius" : "Fahrenheit"}`}>{deg(temperature)}<span className="text-2xl text-muted-foreground">{unit}</span></p>
      {icon ? <span aria-hidden="true" className="text-5xl">{icon}</span> : null}
    </div>
    <p className="mt-1 text-lg">{condition}</p>
    <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-muted-foreground tabular-nums">
      {high !== undefined ? <span>High {deg(high)}</span> : null}
      {low !== undefined ? <span>Low {deg(low)}</span> : null}
      {feelsLike !== undefined ? <span>Feels like {deg(feelsLike)}</span> : null}
    </p>
  </section>
));
ConditionsHeroTile.displayName = "ConditionsHeroTile";

export { ConditionsHeroTile };
