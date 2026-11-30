import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, type GoatTone } from "../lib/gallery-utils";

export interface TrendSparklineProps extends Omit<React.SVGAttributes<SVGSVGElement>, "values"> {
  data: number[];
  tone?: GoatTone;
  width?: number;
  height?: number;
  /** Fill under the line. */
  area?: boolean;
  /** Dot on the last point. */
  showLast?: boolean;
  /** Accessible name. A summary of the first, last, min and max values is added. */
  label?: string;
}

/** Tiny inline trend line. Pure SVG, no axes. */
const TrendSparkline = React.forwardRef<SVGSVGElement, TrendSparklineProps>(
  ({ data, tone = "primary", width = 120, height = 32, area = false, showLast = true, label = "Trend", className, ...props }, ref) => {
    const pad = 3;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const span = max - min || 1;
    const pts = data.map((v, i) => [pad + (data.length > 1 ? (i / (data.length - 1)) * (width - pad * 2) : (width - pad * 2) / 2), pad + (1 - (v - min) / span) * (height - pad * 2)] as const);
    const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    const last = pts[pts.length - 1];
    const color = toneColor(tone);
    return (
      <svg ref={ref} role="img" aria-label={data.length ? `${label}: from ${data[0]} to ${data[data.length - 1]}, low ${min}, high ${max}` : label} viewBox={`0 0 ${width} ${height}`} width={width} height={height} className={cn("inline-block overflow-visible align-middle", className)} {...props}>
        {data.length === 0 ? null : (
          <>
            {area && pts.length > 1 ? <path data-area d={`${line} L${last[0].toFixed(1)} ${height} L${pts[0][0].toFixed(1)} ${height} Z`} fill={toneColor(tone, 0.15)} /> : null}
            <path data-line d={line} fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
            {showLast ? <circle data-last cx={last[0]} cy={last[1]} r={2.5} fill={color} /> : null}
          </>
        )}
      </svg>
    );
  }
);
TrendSparkline.displayName = "TrendSparkline";
export { TrendSparkline };
