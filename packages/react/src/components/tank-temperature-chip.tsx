"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TankTemperatureChipProps extends Base {
  temp: number;
  /** Lowest good temperature. */
  min: number;
  /** Highest good temperature. */
  max: number;
  /** Unit text, default "C". */
  unit?: string;
}

/** Tank temperature chip. Says Cool, Good or Warm in words. */
export const TankTemperatureChip = React.forwardRef<HTMLSpanElement, TankTemperatureChipProps>(({ temp, min, max, unit = "C", className, label, ...props }, ref) => {
  const word = temp < min ? "Cool" : temp > max ? "Warm" : "Good";
  return (
    <span ref={ref} className={cn("inline-flex min-h-7 items-center gap-1.5 rounded-full px-3 py-0.5 text-xs text-foreground", word === "Good" ? "bg-success/15" : "bg-warning/20", className)} {...props}>
      <span className="font-bold tabular-nums">{temp} {"\u00b0"}{unit}</span><span className="font-semibold">{label ?? word}</span>
    </span>
  );
});
TankTemperatureChip.displayName = "TankTemperatureChip";
