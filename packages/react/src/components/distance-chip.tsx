"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export type DistanceUnit = "km" | "mi";

export interface DistanceChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "value" | "defaultValue"> {
  /** Distance in kilometres. */
  km: number;
  /** Controlled unit. */
  unit?: DistanceUnit;
  defaultUnit?: DistanceUnit;
  onUnitChange?: (unit: DistanceUnit) => void;
}

/** Format kilometres as metres under 1 km (or feet under 0.1 mi), otherwise one decimal. */
export function formatDistance(km: number, unit: DistanceUnit) {
  if (unit === "km") return km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(km < 10 ? 1 : 0) + " km";
  const mi = km * 0.621371;
  return mi < 0.1 ? Math.round(mi * 5280) + " ft" : mi.toFixed(mi < 10 ? 1 : 0) + " mi";
}

/** A pill that shows a distance. Press it to flip between kilometres and miles; the unit change is announced. */
const DistanceChip = React.forwardRef<HTMLButtonElement, DistanceChipProps>(({ km, unit, defaultUnit = "km", onUnitChange, className, ...props }, ref) => {
  const [u, setU] = useControllable(unit, defaultUnit, onUnitChange);
  return (
    <button ref={ref} type="button" aria-label={"Distance " + formatDistance(km, u) + ". Switch unit"} onClick={() => setU(u === "km" ? "mi" : "km")} className={cn("inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium tabular-nums text-foreground transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props}>
      <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />{formatDistance(km, u)}
    </button>
  );
});
DistanceChip.displayName = "DistanceChip";

export { DistanceChip };
