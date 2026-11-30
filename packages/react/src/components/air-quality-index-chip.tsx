"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface AirQualityIndexChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  aqi?: number;
  place?: string;
}

export function aqiCategory(aqi: number): { label: string; tone: string } {
  if (aqi <= 50) return { label: "Good", tone: "border-success/40 bg-success/10 text-success" };
  if (aqi <= 100) return { label: "Moderate", tone: "border-warning/40 bg-warning/10 text-warning" };
  if (aqi <= 150) return { label: "Unhealthy for sensitive groups", tone: "border-warning/40 bg-warning/10 text-warning" };
  if (aqi <= 200) return { label: "Unhealthy", tone: "border-destructive/40 bg-destructive/10 text-destructive" };
  if (aqi <= 300) return { label: "Very unhealthy", tone: "border-destructive/40 bg-destructive/10 text-destructive" };
  return { label: "Hazardous", tone: "border-destructive bg-destructive text-destructive-foreground" };
}

/** Air quality index chip: the AQI number with its category and place. */
export const AirQualityIndexChip = React.forwardRef<HTMLSpanElement, AirQualityIndexChipProps>(function AirQualityIndexChip(
  { className, aqi = 168, place = "Millbrook", ...props }, ref
) {
  const c = aqiCategory(aqi);
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", c.tone, className)} {...props}>
      <span className="font-bold tabular-nums">AQI {aqi}</span>
      <span className="break-words font-medium">{c.label}</span>
      <span className="break-words opacity-80">{place}</span>
    </span>
  );
});
