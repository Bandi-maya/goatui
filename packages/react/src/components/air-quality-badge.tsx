"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AirQualityBadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Air quality index, 0 to 500. */
  aqi: number;
}

const BANDS = [
  { max: 50, label: "Good", cls: "text-success" },
  { max: 100, label: "Moderate", cls: "text-warning" },
  { max: 150, label: "Unhealthy for sensitive groups", cls: "text-warning" },
  { max: 200, label: "Unhealthy", cls: "text-destructive" },
  { max: 300, label: "Very unhealthy", cls: "text-destructive" },
  { max: Infinity, label: "Hazardous", cls: "text-destructive" },
] as const;

/** An AQI value with its band name. The band is text, not only colour. */
const AirQualityBadge = React.forwardRef<HTMLSpanElement, AirQualityBadgeProps>(({ aqi, className, ...props }, ref) => {
  const band = BANDS.find((b) => aqi <= b.max)!;
  return (
    <span ref={ref} role="status" aria-label={`Air quality ${aqi}, ${band.label}`} className={cn("inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-card-foreground", className)} {...props}>
      <span aria-hidden="true" className="tabular-nums">AQI {aqi}</span>
      <span aria-hidden="true" className={band.cls}>{band.label}</span>
    </span>
  );
});
AirQualityBadge.displayName = "AirQualityBadge";

export { AirQualityBadge };
