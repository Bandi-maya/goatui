import * as React from "react";
import { cn } from "../lib/utils";
import { extent, linePath, toneStroke, type ChartTone } from "./chart-utils";

export interface SparklineProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  data: readonly number[];
  width?: number;
  height?: number;
  tone?: ChartTone;
  "aria-label": string;
}

/** Tiny inline trend line with no axes. */
const Sparkline = React.forwardRef<SVGSVGElement, SparklineProps>(
  ({ data, width = 96, height = 28, tone = "primary", className, ...props }, ref) => {
    const [lo, hi] = extent(data);
    const step = data.length > 1 ? (width - 4) / (data.length - 1) : 0;
    const d = linePath(data.map((v, i) => [2 + i * step, 2 + (1 - (v - lo) / (hi - lo)) * (height - 4)] as const));
    return (
      <svg ref={ref} role="img" viewBox={`0 0 ${width} ${height}`} width={width} height={height} className={cn("inline-block", className)} {...props}>
        <path d={d} fill="none" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={toneStroke[tone]} />
      </svg>
    );
  }
);
Sparkline.displayName = "Sparkline";

export { Sparkline };
