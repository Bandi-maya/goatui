"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AnglingConditionsChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Air temperature in degrees C. */
  tempC: number;
  /** Wind speed in km/h. */
  windKph: number;
  /** Whether it is raining. */
  rain: boolean;
  /** Wind at or under which conditions are good. Supplied by the parent. */
  calmBelowKph?: number;
  /** Wind above which conditions are rough. Supplied by the parent. */
  roughAboveKph?: number;
}

/** A weather and wind suitability chip for angling. The reading in words and a verdict: Good conditions (success), Breezy (warning) or Rough conditions (destructive). Limits come from the parent. For safety on the water, use the official local forecast. */
const AnglingConditionsChip = React.forwardRef<HTMLSpanElement, AnglingConditionsChipProps>(({ tempC, windKph, rain, calmBelowKph = 15, roughAboveKph = 30, className, ...props }, ref) => {
  const rough = windKph > roughAboveKph, breezy = !rough && (windKph > calmBelowKph || rain);
  const word = rough ? "Rough conditions" : breezy ? "Breezy" : "Good conditions";
  return (
    <span ref={ref} role="status" className={cn("inline-flex max-w-full flex-wrap items-center gap-x-2 rounded-md border-2 bg-card px-1.5 py-0.5 text-xs font-semibold text-foreground", rough ? "border-destructive" : breezy ? "border-warning" : "border-success", className)} {...props}>
      <span>{tempC} C, wind {windKph} km/h{rain ? ", rain" : ""}</span><span>{word}</span>
    </span>
  );
});
AnglingConditionsChip.displayName = "AnglingConditionsChip";

export { AnglingConditionsChip };
