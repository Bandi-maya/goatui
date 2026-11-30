"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, deg } from "../lib/wx-utils";

export interface DailyForecastRangeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  day: string;
  low: number;
  high: number;
  /** Lowest temperature across the whole week. It sets the left end of the bar. */
  weekLow: number;
  /** Highest temperature across the whole week. */
  weekHigh: number;
  condition?: string;
  icon?: React.ReactNode;
}

/** One day of a 7 day forecast. The bar shows the day's range inside the week's range. Values are also written. */
const DailyForecastRangeRow = React.forwardRef<HTMLDivElement, DailyForecastRangeRowProps>(({ day, low, high, weekLow, weekHigh, condition, icon, className, ...props }, ref) => {
  const span = Math.max(weekHigh - weekLow, 1);
  const left = clamp(((low - weekLow) / span) * 100, 0, 100);
  const right = clamp(((high - weekLow) / span) * 100, left, 100);
  return (
    <div ref={ref} role="group" aria-label={`${day}${condition ? `, ${condition}` : ""}, low ${deg(low)}, high ${deg(high)}`} className={cn("flex min-h-11 w-full max-w-[460px] items-center gap-3 text-sm text-card-foreground", className)} {...props}>
      <span className="w-12 shrink-0 font-medium">{day}</span>
      {icon ? <span aria-hidden="true" className="w-6 text-center text-lg">{icon}</span> : null}
      <span aria-hidden="true" className="w-9 text-right tabular-nums text-muted-foreground">{deg(low)}</span>
      <span aria-hidden="true" className="relative h-1.5 flex-1 rounded-full bg-secondary">
        <span className="absolute inset-y-0 rounded-full bg-primary" style={{ left: `${left}%`, width: `${Math.max(right - left, 2)}%` }} />
      </span>
      <span aria-hidden="true" className="w-9 tabular-nums">{deg(high)}</span>
    </div>
  );
});
DailyForecastRangeRow.displayName = "DailyForecastRangeRow";

export { DailyForecastRangeRow };
