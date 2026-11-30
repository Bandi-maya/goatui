"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/iot-utils";

export interface SensorReadingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  label: string;
  value: number;
  unit?: string;
  /** Comfortable range. Outside it the reading is flagged low or high. */
  range?: { min: number; max: number };
  trend?: "up" | "down" | "steady";
  /** For example "Updated 2 min ago". */
  updated?: string;
}

const ARROW = { up: "↑", down: "↓", steady: "→" } as const;

/** A single sensor value with a low, ok or high flag against its range. */
const SensorReadingCard = React.forwardRef<HTMLDivElement, SensorReadingCardProps>(({ label, value, unit, range, trend, updated, className, ...props }, ref) => {
  const flag = range ? (value < range.min ? "low" : value > range.max ? "high" : "ok") : null;
  return (
    <div ref={ref} aria-label={`${label} ${value}${unit ? ` ${unit}` : ""}${flag ? `, ${flag}` : ""}${trend ? `, trending ${trend}` : ""}`} role="group" className={cn(cardShell, "w-44", className)} {...props}>
      <span aria-hidden="true" className="text-xs text-muted-foreground">{label}</span>
      <div aria-hidden="true" className="mt-1 flex items-baseline gap-1">
        <span className="text-3xl font-bold tabular-nums">{value}</span>
        {unit ? <span className="text-sm text-muted-foreground">{unit}</span> : null}
        {trend ? <span className="ml-auto text-sm text-muted-foreground">{ARROW[trend]}</span> : null}
      </div>
      <div aria-hidden="true" className="mt-1 flex items-center justify-between text-[11px]">
        {flag ? <span className={cn("font-semibold", flag === "ok" ? "text-success" : "text-warning")}>{flag === "ok" ? "Normal" : flag === "low" ? "Low" : "High"}</span> : <span />}
        {updated ? <span className="text-muted-foreground">{updated}</span> : null}
      </div>
    </div>
  );
});
SensorReadingCard.displayName = "SensorReadingCard";

export { SensorReadingCard };
