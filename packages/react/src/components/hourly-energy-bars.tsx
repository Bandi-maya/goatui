"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HourlyEnergyBarsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** kWh per hour, from midnight. Shorter than 24 means the day is not over. */
  hours: readonly number[];
  /** Typical kWh for the whole day, for the comparison sentence. */
  typicalDay?: number;
  label?: string;
}

/** Home energy use today as one column per hour. Past hours are solid, the current hour has an outline, the biggest hour is named, and one sentence compares the total so far with a typical day. */
const HourlyEnergyBars = React.forwardRef<HTMLDivElement, HourlyEnergyBarsProps>(({ hours, typicalDay, label = "Energy today", className, ...props }, ref) => {
  const total = hours.reduce((a, b) => a + b, 0), max = Math.max(0.01, ...hours), peak = hours.indexOf(Math.max(...hours)), cur = hours.length - 1;
  const typicalSoFar = typicalDay !== undefined ? (typicalDay * hours.length) / 24 : undefined, diff = typicalSoFar !== undefined ? Math.round(((total - typicalSoFar) / typicalSoFar) * 100) : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{label}</p><p className="text-sm text-foreground"><span className="text-2xl font-semibold tabular-nums">{total.toFixed(1)}</span> kWh</p></div>
      <div role="img" aria-label={`${total.toFixed(1)} kWh so far, biggest hour ${String(peak).padStart(2, "0")}:00`} className="mt-2 flex h-20 items-end gap-px">
        {Array.from({ length: 24 }, (_, i) => {
          const v = hours[i];
          return <span key={i} className={cn("flex-1 rounded-t-[2px]", v === undefined ? "h-px bg-border" : i === cur ? "border-2 border-foreground bg-transparent" : "bg-foreground")} style={v === undefined ? undefined : { height: `${Math.max(4, (v / max) * 100)}%` }} />;
        })}
      </div>
      <div aria-hidden className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
      {hours.length > 0 && <p className="mt-1 text-xs text-muted-foreground">Biggest hour {String(peak).padStart(2, "0")}:00 at {hours[peak].toFixed(1)} kWh.{diff !== undefined ? ` ${diff === 0 ? "Same as a typical day so far." : `${Math.abs(diff)}% ${diff > 0 ? "more" : "less"} than a typical day so far.`}` : ""}</p>}
    </div>
  );
});
HourlyEnergyBars.displayName = "HourlyEnergyBars";

export { HourlyEnergyBars };
