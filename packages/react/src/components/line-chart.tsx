import * as React from "react";
import { cn } from "../lib/utils";
import { extent, linePath, toneFill, toneStroke, type ChartTone } from "./chart-utils";

export interface LineChartProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  data: readonly number[];
  labels?: readonly string[];
  width?: number;
  height?: number;
  tone?: ChartTone;
  /** Fill the area under the line. */
  area?: boolean;
  /** Draw a dot on every point. */
  showPoints?: boolean;
  "aria-label": string;
}

/** Responsive SVG line chart. Scales to its container width through the viewBox. */
const LineChart = React.forwardRef<SVGSVGElement, LineChartProps>(
  ({ data, labels, width = 320, height = 140, tone = "primary", area = false, showPoints = false, className, ...props }, ref) => {
    const pad = 8;
    const [lo, hi] = extent(data);
    const step = data.length > 1 ? (width - pad * 2) / (data.length - 1) : 0;
    const pts = data.map((v, i) => [pad + i * step, pad + (1 - (v - lo) / (hi - lo)) * (height - pad * 2)] as const);
    const d = linePath(pts);
    return (
      <svg ref={ref} role="img" viewBox={`0 0 ${width} ${height}`} className={cn("w-full", className)} {...props}>
        {[0, 0.5, 1].map((t) => (
          <line key={t} x1={pad} x2={width - pad} y1={pad + t * (height - pad * 2)} y2={pad + t * (height - pad * 2)} className="stroke-border" strokeDasharray="3 4" />
        ))}
        {area && pts.length > 1 && (
          <path data-area d={`${d} L${pts[pts.length - 1][0]} ${height - pad} L${pts[0][0]} ${height - pad} Z`} className={cn(toneFill[tone], "stroke-none opacity-15")} />
        )}
        <path data-line d={d} fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={toneStroke[tone]} />
        {showPoints &&
          pts.map(([x, y], i) => (
            <circle key={i} data-point cx={x} cy={y} r={3} className={cn(toneFill[tone], "stroke-background")} strokeWidth={1.5}>
              {labels?.[i] && <title>{`${labels[i]}: ${data[i]}`}</title>}
            </circle>
          ))}
      </svg>
    );
  }
);
LineChart.displayName = "LineChart";

export { LineChart };
