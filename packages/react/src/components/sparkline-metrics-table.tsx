"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SparklineMetric {
  name: string;
  value: string;
  delta: string;
  /** True renders the line and delta in the success tone. */
  up: boolean;
  /** Series points, oldest first. */
  points: number[];
}

export interface SparklineMetricsTableProps extends React.HTMLAttributes<HTMLDivElement> {
  metrics?: SparklineMetric[];
  /** Sparkline label column header. */
  seriesLabel?: string;
}

const DEMO_METRICS: SparklineMetric[] = [
  { name: "Revenue", value: "₹4.2L", delta: "+12.4%", up: true, points: [12, 14, 13, 18, 17, 22, 26, 24, 30] },
  { name: "Signups", value: "1,284", delta: "+4.1%", up: true, points: [8, 10, 9, 12, 11, 13, 12, 15, 16] },
  { name: "Churn", value: "0.8%", delta: "-0.2%", up: true, points: [9, 8, 8, 7, 6, 6, 5, 5, 4] },
  { name: "Latency", value: "84ms", delta: "+9ms", up: false, points: [4, 5, 5, 6, 8, 7, 9, 10, 12] },
];

function sparkPath(pts: number[], w: number, h: number) {
  const min = Math.min(...pts), max = Math.max(...pts);
  const nx = (i: number) => (i / Math.max(1, pts.length - 1)) * (w - 4) + 2;
  const ny = (v: number) => h - 4 - ((v - min) / (max - min || 1)) * (h - 8);
  return pts.map((p, i) => `${i === 0 ? "M" : "L"}${nx(i).toFixed(1)},${ny(p).toFixed(1)}`).join(" ");
}

/** Metrics table with an inline SVG sparkline per row. */
const SparklineMetricsTable = React.forwardRef<HTMLDivElement, SparklineMetricsTableProps>(
  ({ metrics = DEMO_METRICS, seriesLabel = "Trend", className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <th className="px-3 py-2.5">Metric</th>
            <th className="px-3 py-2.5">{seriesLabel}</th>
            <th className="px-3 py-2.5 text-right">Value</th>
            <th className="px-3 py-2.5 text-right">Change</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {metrics.map((m) => (
            <tr key={m.name} className="transition-colors hover:bg-muted/40">
              <td className="px-3 py-2.5 font-semibold text-foreground">{m.name}</td>
              <td className="px-3 py-2.5">
                <svg width="120" height="32" viewBox="0 0 120 32" role="img" aria-label={`${m.name} trend`} className="block">
                  <path
                    d={sparkPath(m.points, 120, 32)}
                    fill="none"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={m.up ? "stroke-success" : "stroke-destructive"}
                  />
                </svg>
              </td>
              <td className="px-3 py-2.5 text-right font-bold tabular-nums text-foreground">{m.value}</td>
              <td className={cn("px-3 py-2.5 text-right font-semibold tabular-nums", m.up ? "text-success" : "text-destructive")}>{m.delta}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
);
SparklineMetricsTable.displayName = "SparklineMetricsTable";

export { SparklineMetricsTable };
