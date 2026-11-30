"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toneCycle, toneFill, type ChartTone } from "./chart-utils";

export interface RoseDatum {
  name: string;
  value: number;
  tone?: ChartTone;
}

const DEFAULT_DATA: RoseDatum[] = [
  { name: "North", value: 34 }, { name: "East", value: 52 }, { name: "South", value: 27 },
  { name: "West", value: 44 }, { name: "Central", value: 19 },
];

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function wedge(cx: number, cy: number, r: number, a0: number, a1: number) {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  return `M ${cx} ${cy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
}

export interface RoseChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: RoseDatum[];
  formatValue?: (v: number) => string;
  "aria-label": string;
}

/** Nightingale rose: equal-angle petals whose radius encodes value. Tap to focus. */
const RoseChart = React.forwardRef<HTMLDivElement, RoseChartProps>(
  ({ data = DEFAULT_DATA, formatValue = (v) => String(v), className, ...props }, ref) => {
    const [sel, setSel] = React.useState<string | null>(null);
    const max = Math.max(...data.map((r) => r.value));
    const span = 360 / data.length;
    const cur = data.find((r) => r.name === sel);
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-[260px]" role="group">
          {data.map((r, i) => {
            const r0 = 12 + (r.value / max) * 78;
            return (
              <path
                key={r.name}
                d={wedge(100, 100, r0, i * span + 3, (i + 1) * span - 3)}
                role="button"
                aria-pressed={sel === r.name}
                tabIndex={0}
                aria-label={`${r.name}: ${formatValue(r.value)}`}
                className={cn(
                  "cursor-pointer outline-none transition-opacity motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring",
                  toneFill[r.tone ?? toneCycle[i % toneCycle.length]]
                )}
                opacity={sel === null || sel === r.name ? 0.9 : 0.3}
                onClick={() => setSel(sel === r.name ? null : r.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSel(sel === r.name ? null : r.name);
                  }
                }}
              />
            );
          })}
        </svg>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {cur ? `${cur.name}: ${formatValue(cur.value)} - ${Math.round((cur.value / max) * 100)}% of the best.` : "Tap a petal."}
        </p>
      </div>
    );
  }
);
RoseChart.displayName = "RoseChart";

export { RoseChart };
