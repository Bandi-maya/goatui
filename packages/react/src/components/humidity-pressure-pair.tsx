"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp } from "../lib/wx-utils";

export interface HumidityPressurePairProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "children"> {
  /** Relative humidity, 0 to 100. */
  humidity: number;
  pressure: number;
  pressureUnit?: "hPa" | "inHg";
  trend?: "rising" | "falling" | "steady";
}

/** Humidity and pressure side by side as a definition list. The pressure trend is written. */
const HumidityPressurePair = React.forwardRef<HTMLDListElement, HumidityPressurePairProps>(({ humidity, pressure, pressureUnit = "hPa", trend, className, ...props }, ref) => (
  <dl ref={ref} className={cn("m-0 grid w-full max-w-[320px] grid-cols-2 gap-3", className)} {...props}>
    <div className="rounded-2xl border border-border bg-card p-4 text-card-foreground">
      <dt className="text-sm text-muted-foreground">Humidity</dt>
      <dd className="m-0 text-2xl font-semibold tabular-nums">{clamp(Math.round(humidity), 0, 100)}%</dd>
    </div>
    <div className="rounded-2xl border border-border bg-card p-4 text-card-foreground">
      <dt className="text-sm text-muted-foreground">Pressure</dt>
      <dd className="m-0 text-2xl font-semibold tabular-nums">{pressureUnit === "inHg" ? pressure.toFixed(2) : Math.round(pressure)} <span className="text-sm font-medium">{pressureUnit}</span>
        {trend ? <span className="block text-xs font-medium text-muted-foreground">{trend === "rising" ? "Rising" : trend === "falling" ? "Falling" : "Steady"}</span> : null}
      </dd>
    </div>
  </dl>
));
HumidityPressurePair.displayName = "HumidityPressurePair";

export { HumidityPressurePair };
