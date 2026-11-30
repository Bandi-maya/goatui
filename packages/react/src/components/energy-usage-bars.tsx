"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/iot-utils";

export interface EnergyUsagePoint {
  label: string;
  kwh: number;
}

export interface EnergyUsageBarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  data: readonly EnergyUsagePoint[];
  unit?: string;
  title?: string;
}

/** Usage per period as vertical bars. The peak bar is marked. */
const EnergyUsageBars = React.forwardRef<HTMLDivElement, EnergyUsageBarsProps>(({ data, unit = "kWh", title = "Energy use", className, ...props }, ref) => {
  const max = Math.max(1, ...data.map((d) => d.kwh));
  const total = data.reduce((a, d) => a + d.kwh, 0);
  const peak = data.reduce((p, d, i) => (d.kwh > data[p].kwh ? i : p), 0);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">{title}</strong>
        <span className="text-xs tabular-nums text-muted-foreground">{+total.toFixed(1)} {unit} total</span>
      </div>
      <ul className="mt-4 flex h-28 items-end gap-2">
        {data.map((d, i) => (
          <li key={d.label} aria-label={`${d.label} ${d.kwh} ${unit}${i === peak ? ", peak" : ""}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <div aria-hidden="true" className={cn("w-full rounded-t-md transition-[height] duration-300 motion-reduce:transition-none", i === peak ? "bg-primary" : "bg-primary/40")} style={{ height: `${(d.kwh / max) * 100}%` }} />
            <span aria-hidden="true" className="text-[11px] text-muted-foreground">{d.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
EnergyUsageBars.displayName = "EnergyUsageBars";

export { EnergyUsageBars };
