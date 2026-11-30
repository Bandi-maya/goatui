"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { linePath, toneStroke } from "./chart-utils";

export interface CompareRange {
  /** Button label, e.g. "7d". */
  label: string;
  current: number[];
  previous: number[];
  /** X-axis labels for this range. */
  labels?: string[];
}

const D7 = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const CUR7 = [22, 30, 26, 41, 38, 55, 49];
const PREV7 = [18, 24, 29, 25, 34, 31, 40];

const DEFAULT_RANGES: CompareRange[] = [
  { label: "7d", current: CUR7, previous: PREV7, labels: D7 },
  {
    label: "30d",
    current: [...CUR7, ...CUR7, ...CUR7, ...CUR7, 50, 47].slice(0, 30),
    previous: [...PREV7, ...PREV7, ...PREV7, ...PREV7, 36, 33].slice(0, 30),
  },
];

export interface ComparePeriodChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  ranges?: CompareRange[];
  formatValue?: (v: number) => string;
  "aria-label": string;
}

/** Current period as a filled area against the previous period as a dashed line. */
const ComparePeriodChart = React.forwardRef<HTMLDivElement, ComparePeriodChartProps>(
  ({ ranges = DEFAULT_RANGES, formatValue = (v) => String(v), className, ...props }, ref) => {
    const [active, setActive] = React.useState(0);
    const range = ranges[active] ?? ranges[0];
    const W = 560, H = 210, P = 26;
    const max = Math.max(...range.current, ...range.previous) * 1.1;
    const step = (W - P * 2) / Math.max(1, range.current.length - 1);
    const pts = (vals: number[]): [number, number][] =>
      vals.map((v, i) => [P + i * step, H - P - (v / max) * (H - P * 2)]);
    const area = linePath(pts(range.current)) + ` L${W - P},${H - P} L${P},${H - P} Z`;
    const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
    const cur = sum(range.current), prev = sum(range.previous);
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="mb-2 flex gap-2">
          {ranges.map((r, i) => (
            <button
              key={r.label}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full border border-border px-2.5 py-1 transition-colors",
                active === i ? "bg-primary text-primary-foreground" : "text-foreground"
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
          <path d={linePath(pts(range.previous))} fill="none" strokeWidth={2} strokeDasharray="5 4" className={toneStroke.muted} />
          <path d={area} className="fill-primary/15" />
          <path d={linePath(pts(range.current))} fill="none" strokeWidth={2.5} strokeLinecap="round" className={toneStroke.primary} />
          {(range.labels ?? []).map((d, i) => (
            <text key={d + i} x={P + i * ((W - P * 2) / Math.max(1, (range.labels?.length ?? 1) - 1))} y={H - 6} textAnchor="middle" className="fill-muted-foreground text-[10px]">
              {d}
            </text>
          ))}
        </svg>
        <p className="mt-1.5 text-muted-foreground">
          Current {formatValue(cur)} vs previous {formatValue(prev)} ({prev === 0 ? "n/a" : `${cur >= prev ? "+" : ""}${Math.round((cur / prev - 1) * 100)}%`})
        </p>
      </div>
    );
  }
);
ComparePeriodChart.displayName = "ComparePeriodChart";

export { ComparePeriodChart };
