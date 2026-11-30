"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface HeatScaleLegendProps extends Omit<LoaderBaseProps, "children"> {
  min: number;
  max: number;
  /** Steps in the ramp, 3 to 7. */
  steps?: number;
  unit?: string;
}

/** Legend for heat cells: a stepped ramp with the low and high ends labeled. Matches the ramps in CohortRetentionGrid. */
export const HeatScaleLegend = React.forwardRef<HTMLDivElement, HeatScaleLegendProps>(({ min, max, steps = 5, unit = "", className, label = "Color scale", ...props }, ref) => {
  const n = Math.max(3, Math.min(7, steps));
  return (
    <div ref={ref} role="img" aria-label={`${label}: ${min}${unit} lowest to ${max}${unit} highest`} className={cn("box-border grid w-full max-w-[16rem] gap-1", className)} {...props}>
      <div className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (<span key={i} className="h-2.5 flex-1 rounded-sm bg-primary" style={{ opacity: 0.12 + (0.88 * i) / (n - 1) }} />))}
      </div>
      <div className="flex justify-between text-[11px] tabular-nums text-muted-foreground" aria-hidden="true"><span>{min}{unit}</span><span>{max}{unit}</span></div>
    </div>
  );
});
HeatScaleLegend.displayName = "HeatScaleLegend";
