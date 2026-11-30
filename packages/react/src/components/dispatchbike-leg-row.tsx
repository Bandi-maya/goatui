"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeLegRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Distance of the leg in kilometres. */
  km: number;
  /** Average riding speed in kilometres an hour. */
  kmh: number;
}

const num = (n: number) => Number(n.toFixed(1));

/** A leg time row. A distance line with a start and end mark and a line in words (Leg 4.2 km, about 17 min at 15 km/h). The minutes are the distance over the speed, rounded up. Distance and speed are props from the desk, nothing is routed. */
const DispatchbikeLegRow = React.forwardRef<HTMLDivElement, DispatchbikeLegRowProps>(({ km, kmh, className, ...props }, ref) => {
  const min = kmh > 0 ? Math.ceil((km / kmh) * 60) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-card" /><span className="h-0.5 flex-1 bg-foreground" /><span className="h-3 w-3 rounded-md border-2 border-foreground bg-foreground" /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Leg ${num(km)} km, about ${min} min at ${kmh} km/h`}</p>
    </div>
  );
});
DispatchbikeLegRow.displayName = "DispatchbikeLegRow";

export { DispatchbikeLegRow };
