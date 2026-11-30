"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toneBg, type ChartTone } from "./chart-utils";

export interface LollipopDatum {
  label: string;
  value: number;
}

const DEFAULT_DATA: LollipopDatum[] = [
  { label: "Mon", value: 34 }, { label: "Tue", value: 52 }, { label: "Wed", value: 41 },
  { label: "Thu", value: 66 }, { label: "Fri", value: 58 }, { label: "Sat", value: 80 }, { label: "Sun", value: 47 },
];

export interface LollipopChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: LollipopDatum[];
  /** Value that maps to full height; defaults to the data maximum padded. */
  max?: number;
  tone?: ChartTone;
  formatValue?: (v: number) => string;
  "aria-label": string;
}

/** Stem-and-dot columns; tap a day to pin its value. */
const LollipopChart = React.forwardRef<HTMLDivElement, LollipopChartProps>(
  ({ data = DEFAULT_DATA, max, tone = "primary", formatValue = (v) => String(v), className, ...props }, ref) => {
    const [sel, setSel] = React.useState<number | null>(null);
    const ceiling = max ?? Math.max(...data.map((d) => d.value)) * 1.12;
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="flex h-44 items-end gap-2" role="img">
          {data.map((d, i) => (
            <button
              key={d.label + i}
              type="button"
              aria-pressed={sel === i}
              aria-label={`${d.label}: ${formatValue(d.value)}`}
              onClick={() => setSel((s) => (s === i ? null : i))}
              className="group flex h-full flex-1 flex-col items-center justify-end gap-1"
            >
              <span className="relative flex w-full flex-1 items-end justify-center">
                <span
                  className={cn("w-[3px] rounded-full transition-opacity", toneBg[tone], sel === null || sel === i ? "opacity-100" : "opacity-40")}
                  style={{ height: `${(d.value / ceiling) * 100}%` }}
                />
                <span
                  className={cn(
                    "absolute h-3.5 w-3.5 rounded-full border-2 border-background transition-[transform,box-shadow] duration-150 ease-out-strong motion-reduce:transition-none",
                    toneBg[tone],
                    sel === i && "scale-125 shadow-md ring-2 ring-ring"
                  )}
                  style={{ bottom: `calc(${(d.value / ceiling) * 100}% - 7px)` }}
                />
              </span>
              <span className="text-muted-foreground">{d.label}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {sel === null ? "Tap a column." : `${data[sel].label}: ${formatValue(data[sel].value)}`}
        </p>
      </div>
    );
  }
);
LollipopChart.displayName = "LollipopChart";

export { LollipopChart };
