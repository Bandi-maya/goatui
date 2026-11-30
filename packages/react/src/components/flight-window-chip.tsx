"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FlightWindowChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Air temperature in degrees C. */
  tempC: number;
  /** Wind speed in km/h. */
  windKph: number;
  /** Whether it is raining. */
  rain: boolean;
  /** Lowest temperature bees fly in, from the keeper. */
  minTempC?: number;
  /** Highest wind bees fly in, from the keeper. */
  maxWindKph?: number;
}

/** An apiary weather and flight window chip. The reading in words (14 C, wind 12 km/h) and a verdict: Good flying weather (success), Marginal, few bees out (warning) or Bees stay in (destructive, rain or beyond both limits). The limits come from the parent. */
const FlightWindowChip = React.forwardRef<HTMLSpanElement, FlightWindowChipProps>(({ tempC, windKph, rain, minTempC = 12, maxWindKph = 25, className, ...props }, ref) => {
  const coldBad = tempC < minTempC, windBad = windKph > maxWindKph;
  const stay = rain || (coldBad && windBad);
  const marginal = !stay && (coldBad || windBad);
  const word = stay ? "Bees stay in" : marginal ? "Marginal, few bees out" : "Good flying weather";
  return (
    <span ref={ref} role="status" className={cn("inline-flex max-w-full flex-wrap items-center gap-x-2 rounded-md border-2 bg-card px-1.5 py-0.5 text-xs font-semibold text-foreground", stay ? "border-destructive" : marginal ? "border-warning" : "border-success", className)} {...props}>
      <span>{tempC} C, wind {windKph} km/h{rain ? ", rain" : ""}</span>
      <span>{word}</span>
    </span>
  );
});
FlightWindowChip.displayName = "FlightWindowChip";

export { FlightWindowChip };
