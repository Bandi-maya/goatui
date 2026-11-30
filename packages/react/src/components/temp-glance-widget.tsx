"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TempGlanceWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  place: string;
  temp: number;
  /** Condition in words, for example Light rain. */
  condition: string;
  high: number;
  low: number;
  unit?: "C" | "F";
  /** Chance of rain in percent, optional. */
  rainChance?: number;
}

/** A small weather widget. Place, big temperature, the condition in words, high and low, and an optional rain chance written with a small bar. The condition text always carries the meaning, with no icon needed. */
const TempGlanceWidget = React.forwardRef<HTMLDivElement, TempGlanceWidgetProps>(({ place, temp, condition, high, low, unit = "C", rainChance, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-[11rem] rounded-md border border-border bg-card p-3", className)} {...props}>
    <p className="truncate text-xs font-semibold text-foreground">{place}</p>
    <p className="text-4xl font-semibold tabular-nums leading-tight text-foreground">{temp}&deg;<span className="sr-only"> {unit === "C" ? "Celsius" : "Fahrenheit"}</span></p>
    <p className="text-sm text-foreground">{condition}</p>
    <p className="text-xs tabular-nums text-muted-foreground">H {high}&deg; L {low}&deg;</p>
    {rainChance !== undefined && <div className="mt-1.5"><div aria-hidden className="h-1.5 overflow-hidden rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${rainChance}%` }} /></div><p className="mt-0.5 text-xs text-muted-foreground">{rainChance}% chance of rain</p></div>}
  </div>
));
TempGlanceWidget.displayName = "TempGlanceWidget";

export { TempGlanceWidget };
