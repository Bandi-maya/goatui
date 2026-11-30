"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell } from "../lib/auto-utils";

export interface RangeMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Estimated range left. */
  range: number;
  /** Range at a full battery or tank. */
  full: number;
  unit?: string;
  /** Range under which the meter warns. */
  reserve?: number;
}

/** Remaining range against full range. Warns under the reserve. */
const RangeMeter = React.forwardRef<HTMLDivElement, RangeMeterProps>(({ range, full, unit = "km", reserve = 50, className, ...props }, ref) => {
  const low = range < reserve;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[300px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <span><span className="text-3xl font-bold tabular-nums">{range}</span> <span className="text-sm text-muted-foreground">{unit}</span></span>
        <span className="text-xs text-muted-foreground">of {full} {unit}</span>
      </div>
      <Meter value={range} max={full} label="Remaining range" className="mt-2 h-3" barClassName={low ? "bg-destructive" : undefined} />
      {low ? <p role="status" className="mt-2 text-xs font-semibold text-destructive">Low range. Under {reserve} {unit} left.</p> : null}
    </div>
  );
});
RangeMeter.displayName = "RangeMeter";

export { RangeMeter };
