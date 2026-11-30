"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toneCycle, toneFill, type ChartTone } from "./chart-utils";

export interface SunburstItem {
  name: string;
  value: number;
  children?: { name: string; value: number }[];
  tone?: ChartTone;
}

const DEFAULT_DATA: SunburstItem[] = [
  { name: "Product", value: 46, children: [{ name: "Hardware", value: 26 }, { name: "Software", value: 20 }] },
  { name: "Services", value: 32, children: [{ name: "Support", value: 18 }, { name: "Cloud", value: 14 }] },
  { name: "Other", value: 22, children: [{ name: "Licensing", value: 12 }, { name: "Ads", value: 10 }] },
];

function arc(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number): string {
  const p = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p(r1, a0)} A${r1},${r1} 0 ${large} 1 ${p(r1, a1)} L${p(r0, a1)} A${r0},${r0} 0 ${large} 0 ${p(r0, a0)} Z`;
}

export interface SunburstChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: SunburstItem[];
  "aria-label": string;
}

/** Two-level sunburst; tap a segment to focus it, tap again to clear. */
const SunburstChart = React.forwardRef<HTMLDivElement, SunburstChartProps>(
  ({ data = DEFAULT_DATA, className, ...props }, ref) => {
    const [sel, setSel] = React.useState<string | null>(null);
    const total = data.reduce((s, x) => s + x.value, 0);
    let a = -Math.PI / 2;
    const C = 120, R0 = 34, R1 = 76, R2 = 112;
    const selItem = data.flatMap((s) => [s, ...(s.children ?? [])]).find((x) => x.name === sel);
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <svg viewBox="0 0 240 240" className="mx-auto w-full max-w-[280px]" role="img">
          {data.map((s, si) => {
            const a0 = a;
            const a1 = a + (s.value / total) * Math.PI * 2;
            a = a1;
            const gap = 0.02;
            let ka = a0;
            const tone = s.tone ?? toneCycle[si % toneCycle.length];
            return (
              <g key={s.name}>
                <path
                  d={arc(C, C, R0 + 2, R1, a0 + gap, a1 - gap)}
                  className={cn(toneFill[tone], "cursor-pointer transition-opacity motion-reduce:transition-none", sel === s.name && "stroke-foreground")}
                  strokeWidth={sel === s.name ? 2 : 0}
                  opacity={sel && sel !== s.name && !(s.children ?? []).some((k) => k.name === sel) ? 0.35 : 1}
                  onClick={() => setSel((x) => (x === s.name ? null : s.name))}
                />
                {(s.children ?? []).map((k) => {
                  const k0 = ka;
                  const k1 = ka + (k.value / total) * Math.PI * 2;
                  ka = k1;
                  return (
                    <path
                      key={k.name}
                      d={arc(C, C, R1 + 4, R2, k0 + gap / 2, k1 - gap / 2)}
                      className={cn(toneFill[tone], "cursor-pointer transition-opacity motion-reduce:transition-none")}
                      opacity={sel && sel !== k.name ? 0.35 : 0.7}
                      strokeWidth={sel === k.name ? 2 : 0}
                      onClick={() => setSel((x) => (x === k.name ? null : k.name))}
                    />
                  );
                })}
              </g>
            );
          })}
          <text x={C} y={C - 4} textAnchor="middle" className="fill-foreground text-lg font-bold">
            {selItem ? Math.round((selItem.value / total) * 100) + "%" : "100%"}
          </text>
          <text x={C} y={C + 14} textAnchor="middle" className="fill-muted-foreground text-[10px]">
            {sel ? (sel.length > 12 ? sel.slice(0, 12) : sel) : "All"}
          </text>
        </svg>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {sel && selItem ? `${selItem.name}: ${selItem.value} (${Math.round((selItem.value / total) * 100)}%)` : "Tap a segment."}
        </p>
      </div>
    );
  }
);
SunburstChart.displayName = "SunburstChart";

export { SunburstChart };
