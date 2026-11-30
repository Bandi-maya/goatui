"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const DEFAULT_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const DEFAULT_LO = [4, 6, 9, 13, 17, 21, 24, 23];
const DEFAULT_HI = [14, 16, 21, 26, 31, 34, 36, 35];

export interface RangeAreaChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  labels?: string[];
  low?: number[];
  high?: number[];
  /** Scale ceiling; defaults to the high maximum padded. */
  max?: number;
  formatValue?: (v: number) => string;
  "aria-label": string;
}

/** Filled band between a low and a high series; tap a label for its range. */
const RangeAreaChart = React.forwardRef<HTMLDivElement, RangeAreaChartProps>(
  ({ labels = DEFAULT_LABELS, low = DEFAULT_LO, high = DEFAULT_HI, max, formatValue = (v) => String(v), className, ...props }, ref) => {
    const [hover, setHover] = React.useState<number | null>(null);
    const W = 100, H = 46;
    const ceiling = max ?? Math.max(...high) * 1.1;
    const x = (i: number) => (i / Math.max(1, labels.length - 1)) * W;
    const y = (v: number) => H - (v / ceiling) * H;
    const top = high.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    const bot = low.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).reverse().join(" ");
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="relative" role="img">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden className="h-28 w-full">
            <polygon points={`${top} ${bot}`} className="fill-primary/20" />
            <polyline points={top} fill="none" strokeWidth={1} vectorEffect="non-scaling-stroke" className="stroke-primary" />
            <polyline points={low.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")} fill="none" strokeWidth={1} strokeDasharray="3 2" vectorEffect="non-scaling-stroke" className="stroke-primary/60" />
          </svg>
          <div className="flex">
            {labels.map((m, i) => (
              <button
                key={m + i}
                type="button"
                aria-label={`${m}: low ${formatValue(low[i])}, high ${formatValue(high[i])}`}
                aria-pressed={hover === i}
                onClick={() => setHover(hover === i ? null : i)}
                className={cn("flex-1 rounded py-0.5 text-center text-muted-foreground transition-colors", hover === i && "bg-accent text-foreground")}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {hover === null
            ? "Tap a label for its range."
            : `${labels[hover]}: ${formatValue(low[hover])} to ${formatValue(high[hover])}, spread ${formatValue(high[hover] - low[hover])}.`}
        </p>
      </div>
    );
  }
);
RangeAreaChart.displayName = "RangeAreaChart";

export { RangeAreaChart };
