"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { linePath } from "./chart-utils";

export interface SparkKpi {
  name: string;
  /** Display value, e.g. "8,412". */
  value: string;
  /** Delta in percent; sign picks the tone. */
  delta: number;
  /** Spark values, oldest first. */
  spark: number[];
}

const DEFAULT_KPIS: SparkKpi[] = [
  { name: "MRR", value: "₹4.2L", delta: +8.1, spark: [22, 28, 26, 34, 39, 44] },
  { name: "Users", value: "8,412", delta: +3.4, spark: [40, 44, 41, 48, 52, 55] },
  { name: "Churn", value: "1.9%", delta: -0.4, spark: [30, 26, 28, 22, 20, 18] },
  { name: "Uptime", value: "99.95%", delta: +0.02, spark: [48, 50, 49, 51, 50, 52] },
  { name: "Tickets", value: "132", delta: -12.5, spark: [52, 46, 40, 38, 30, 26] },
  { name: "Latency", value: "184ms", delta: -6.0, spark: [44, 40, 42, 36, 33, 30] },
];

function sparkPoints(vals: number[], w: number, h: number): [number, number][] {
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  return vals.map((v, i) => [(i / (vals.length - 1)) * w, h - 3 - ((v - min) / span) * (h - 6)]);
}

export interface SparkMatrixGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  items?: SparkKpi[];
  "aria-label": string;
}

/** Grid of KPI tiles, each with its own sparkline; tap a tile to pin it. */
const SparkMatrixGrid = React.forwardRef<HTMLDivElement, SparkMatrixGridProps>(
  ({ items = DEFAULT_KPIS, className, ...props }, ref) => {
    const [sel, setSel] = React.useState<string | null>(null);
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="img">
          {items.map((k) => {
            const up = k.delta >= 0;
            return (
              <button
                key={k.name}
                type="button"
                aria-pressed={sel === k.name}
                onClick={() => setSel((s) => (s === k.name ? null : k.name))}
                className={cn(
                  "flex flex-col gap-0.5 rounded-lg border border-border bg-card p-3 text-left transition-shadow",
                  sel === k.name && "shadow-md ring-2 ring-ring"
                )}
              >
                <span className="text-muted-foreground">{k.name}</span>
                <span className="text-base font-bold tabular-nums text-foreground">{k.value}</span>
                <svg viewBox="0 0 84 26" aria-hidden className="h-6 w-full">
                  <path d={linePath(sparkPoints(k.spark, 84, 26))} fill="none" strokeWidth={1.8} strokeLinecap="round" className={up ? "stroke-success" : "stroke-destructive"} />
                </svg>
                <span className={cn("tabular-nums", up ? "text-success" : "text-destructive")}>
                  {up ? "+" : ""}{k.delta}%
                </span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {sel ? `${sel} pinned. Tap again to clear.` : "Tap a tile to pin it."}
        </p>
      </div>
    );
  }
);
SparkMatrixGrid.displayName = "SparkMatrixGrid";

export { SparkMatrixGrid };
