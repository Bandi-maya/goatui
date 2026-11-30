"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/auto-utils";

export interface ChargeLimitSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
}

/** A charge limit picker. A native range input gives keyboard and screen reader support. */
const ChargeLimitSlider = React.forwardRef<HTMLDivElement, ChargeLimitSliderProps>(({ value, defaultValue = 80, onValueChange, min = 50, max = 100, className, ...props }, ref) => {
  const [limit, setLimit] = useControllable(value, defaultValue, onValueChange);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[300px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <label htmlFor="charge-limit" className="text-sm font-bold">Charge limit</label>
        <output htmlFor="charge-limit" className="text-sm tabular-nums">{limit}%</output>
      </div>
      <input id="charge-limit" type="range" min={min} max={max} step={5} value={limit} onChange={(e) => setLimit(Number(e.target.value))} className={cn("mt-2 h-11 w-full cursor-pointer accent-primary", focusRing)} />
      <p className="text-xs text-muted-foreground">{limit > 90 ? "Best for long trips. Daily use at 100% wears the battery faster." : "Good for daily use."}</p>
    </div>
  );
});
ChargeLimitSlider.displayName = "ChargeLimitSlider";

export { ChargeLimitSlider };
