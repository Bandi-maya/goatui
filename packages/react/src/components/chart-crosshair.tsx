"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChartCrosshairProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pixel position inside the chart box. Leave one out to draw only the other line. */
  x?: number;
  y?: number;
  /** Small tags on the axes, such as "Mar 4" and "1.2k". */
  xLabel?: React.ReactNode;
  yLabel?: React.ReactNode;
  /** Draw only when true. Default true. */
  active?: boolean;
}

/** Overlay with a vertical and a horizontal guide line and optional axis tags. Put it in a relative box on top of your chart. It ignores the pointer and is hidden from assistive tech, so give screen reader users the values through your tooltip or table. */
export function ChartCrosshair({ x, y, xLabel, yLabel, active = true, className, ...props }: ChartCrosshairProps) {
  if (!active) return null;
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} {...props}>
      {x !== undefined && (
        <>
          <span data-crosshair="x" className="absolute inset-y-0 w-px bg-foreground/40" style={{ left: x }} />
          {xLabel && <span className="absolute bottom-0 -translate-x-1/2 rounded bg-foreground px-1.5 py-0.5 text-[11px] tabular-nums text-background" style={{ left: x }}>{xLabel}</span>}
        </>
      )}
      {y !== undefined && (
        <>
          <span data-crosshair="y" className="absolute inset-x-0 h-px bg-foreground/40" style={{ top: y }} />
          {yLabel && <span className="absolute left-0 -translate-y-1/2 rounded bg-foreground px-1.5 py-0.5 text-[11px] tabular-nums text-background" style={{ top: y }}>{yLabel}</span>}
        </>
      )}
    </div>
  );
}
