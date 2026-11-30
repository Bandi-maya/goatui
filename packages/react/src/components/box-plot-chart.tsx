"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BoxPlotDatum {
  label: string;
  min: number;
  q1: number;
  med: number;
  q3: number;
  max: number;
}

const DEFAULT_DATA: BoxPlotDatum[] = [
  { label: "Alpha", min: 12, q1: 24, med: 38, q3: 55, max: 72 },
  { label: "Beta", min: 20, q1: 34, med: 46, q3: 60, max: 84 },
  { label: "Gamma", min: 8, q1: 18, med: 30, q3: 44, max: 58 },
];

export interface BoxPlotChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: BoxPlotDatum[];
  /** Scale ceiling; defaults to the largest max padded. */
  max?: number;
  "aria-label": string;
}

/** Box-and-whisker columns; tap a cohort for its spread. */
const BoxPlotChart = React.forwardRef<HTMLDivElement, BoxPlotChartProps>(
  ({ data = DEFAULT_DATA, max, className, ...props }, ref) => {
    const [sel, setSel] = React.useState<number | null>(null);
    const ceiling = max ?? Math.max(...data.map((b) => b.max)) * 1.08;
    const y = (v: number) => 100 - (v / ceiling) * 100;
    const cur = sel === null ? null : data[sel];
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="flex h-48 items-stretch justify-center gap-6" role="group">
          {data.map((b, i) => (
            <button
              key={b.label}
              type="button"
              aria-pressed={sel === i}
              aria-label={`${b.label}: min ${b.min}, median ${b.med}, max ${b.max}`}
              onClick={() => setSel(sel === i ? null : i)}
              className={cn(
                "relative w-16 transition-opacity motion-reduce:transition-none",
                sel !== null && sel !== i && "opacity-40"
              )}
            >
              <span className="absolute left-1/2 w-px -translate-x-1/2 bg-muted-foreground" style={{ top: y(b.max) + "%", bottom: 100 - y(b.min) + "%" }} />
              <span className="absolute left-1/4 right-1/4 h-px bg-muted-foreground" style={{ bottom: 100 - y(b.max) + "%" }} />
              <span className="absolute left-1/4 right-1/4 h-px bg-muted-foreground" style={{ bottom: 100 - y(b.min) + "%" }} />
              <span
                className={cn(
                  "absolute left-1 right-1 rounded-md border-2 border-primary bg-primary/20 transition-shadow",
                  sel === i && "shadow-md ring-2 ring-ring"
                )}
                style={{ top: y(b.q3) + "%", bottom: 100 - y(b.q1) + "%" }}
              >
                <span className="absolute left-0 right-0 h-0.5 bg-primary" style={{ bottom: ((b.med - b.q1) / Math.max(1, b.q3 - b.q1)) * 100 + "%" }} />
              </span>
              <span className="absolute -bottom-5 left-0 right-0 text-center text-muted-foreground">{b.label}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-6 text-muted-foreground">
          {cur ? `${cur.label}: ${cur.min}-${cur.max}, median ${cur.med}, middle half ${cur.q1}-${cur.q3}.` : "Tap a cohort for its spread."}
        </p>
      </div>
    );
  }
);
BoxPlotChart.displayName = "BoxPlotChart";

export { BoxPlotChart };
