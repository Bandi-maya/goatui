"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BatteryDevice { id: string; name: string; percent: number; charging?: boolean }

export interface DeviceBatteryRowProps extends React.HTMLAttributes<HTMLUListElement> {
  devices: readonly BatteryDevice[];
  /** Percent under which a device says Low. */
  lowAt?: number;
}

/** Battery levels for paired devices in one row of columns. Each shows a battery shape filled to its level, the percent, the name, and a word when it is charging or low. */
const DeviceBatteryRow = React.forwardRef<HTMLUListElement, DeviceBatteryRowProps>(({ devices, lowAt = 20, className, ...props }, ref) => (
  <ul ref={ref} aria-label="Device batteries" className={cn("grid w-full max-w-sm gap-2 rounded-md border border-border bg-card p-3", className)} style={{ gridTemplateColumns: `repeat(${Math.max(devices.length, 1)}, minmax(0, 1fr))` }} {...props}>
    {devices.map((d) => {
      const low = d.percent < lowAt && !d.charging;
      return (
        <li key={d.id} className="flex flex-col items-center gap-1 text-center" aria-label={`${d.name}, ${d.percent} percent${d.charging ? ", charging" : low ? ", low" : ""}`}>
          <span aria-hidden className="flex items-center"><span className={cn("relative h-5 w-9 overflow-hidden rounded-sm border-2 border-foreground", low && "border-dashed")}><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${d.percent}%` }} /></span><span className="h-2 w-0.5 bg-foreground" /></span>
          <span aria-hidden className="text-sm font-semibold tabular-nums text-foreground">{d.percent}%</span>
          <span aria-hidden className="w-full truncate text-xs text-muted-foreground">{d.name}</span>
          <span aria-hidden className="min-h-4 text-xs font-semibold text-foreground">{d.charging ? "Charging" : low ? "Low" : ""}</span>
        </li>
      );
    })}
  </ul>
));
DeviceBatteryRow.displayName = "DeviceBatteryRow";

export { DeviceBatteryRow };
