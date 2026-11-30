import * as React from "react";
import { cn } from "../lib/utils";
import { extent, toneBg, type ChartTone } from "./chart-utils";

export interface BarDatum {
  label: string;
  value: number;
  tone?: ChartTone;
}

export interface BarChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: readonly BarDatum[];
  /** Pixel height of the plot area. */
  height?: number;
  tone?: ChartTone;
  showValues?: boolean;
  orientation?: "vertical" | "horizontal";
  "aria-label": string;
}

/** Labelled bar chart drawn with plain elements; bars scale to the largest value. */
const BarChart = React.forwardRef<HTMLDivElement, BarChartProps>(
  ({ data, height = 160, tone = "primary", showValues = false, orientation = "vertical", className, ...props }, ref) => {
    const [, hi] = extent(data.map((d) => d.value), true);
    const pct = (v: number) => `${Math.max(0, (v / hi) * 100)}%`;
    if (orientation === "horizontal") {
      return (
        <div ref={ref} role="img" className={cn("flex w-full flex-col gap-2 text-xs", className)} {...props}>
          {data.map((d) => (
            <div key={d.label} className="flex items-center gap-2">
              <span className="w-20 shrink-0 truncate text-muted-foreground">{d.label}</span>
              <div className="h-2.5 flex-1 rounded-full bg-muted">
                <div data-bar className={cn("h-full rounded-full", toneBg[d.tone ?? tone])} style={{ width: pct(d.value) }} />
              </div>
              {showValues && <span className="w-10 text-right tabular-nums text-foreground">{d.value}</span>}
            </div>
          ))}
        </div>
      );
    }
    return (
      <div ref={ref} role="img" className={cn("w-full text-xs", className)} {...props}>
        <div className="flex items-end gap-2" style={{ height }}>
          {data.map((d) => (
            <div key={d.label} className="flex h-full flex-1 flex-col justify-end">
              {showValues && <span className="mb-1 text-center tabular-nums text-foreground">{d.value}</span>}
              <div data-bar className={cn("w-full rounded-t-md", toneBg[d.tone ?? tone])} style={{ height: pct(d.value) }} />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex gap-2">
          {data.map((d) => (
            <span key={d.label} className="flex-1 truncate text-center text-muted-foreground">
              {d.label}
            </span>
          ))}
        </div>
      </div>
    );
  }
);
BarChart.displayName = "BarChart";

export { BarChart };
