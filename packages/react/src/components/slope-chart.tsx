"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlopeDatum {
  name: string;
  /** Value on the left axis. */
  a: number;
  /** Value on the right axis. */
  b: number;
}

const DEFAULT_DATA: SlopeDatum[] = [
  { name: "Search", a: 38, b: 56 },
  { name: "Social", a: 44, b: 31 },
  { name: "Email", a: 22, b: 34 },
  { name: "Direct", a: 51, b: 49 },
];

export interface SlopeChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: SlopeDatum[];
  /** Axis captions, e.g. ["Q3", "Q4"]. */
  periods?: [string, string];
  /** Scale ceiling; defaults to the data maximum padded. */
  max?: number;
  "aria-label": string;
}

/** Lines connecting two periods per series; risers and fallers pick tones. */
const SlopeChart = React.forwardRef<HTMLDivElement, SlopeChartProps>(
  ({ data = DEFAULT_DATA, periods = ["Q3", "Q4"], max, className, ...props }, ref) => {
    const [sel, setSel] = React.useState<string | null>(null);
    const H = 210, P = 74, W = 420;
    const ceiling = max ?? Math.max(...data.flatMap((s) => [s.a, s.b])) * 1.15;
    const y = (v: number) => 14 + (1 - v / ceiling) * (H - 34);
    const cur = data.find((x) => x.name === sel);
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
          {data.map((s) => {
            const up = s.b >= s.a;
            const dim = sel !== null && sel !== s.name;
            return (
              <g
                key={s.name}
                className={cn("cursor-pointer transition-opacity motion-reduce:transition-none", dim && "opacity-25")}
                onClick={() => setSel((x) => (x === s.name ? null : s.name))}
              >
                <line x1={P} y1={y(s.a)} x2={W - P} y2={y(s.b)} strokeWidth={sel === s.name ? 3 : 2} className={up ? "stroke-success" : "stroke-destructive"} />
                <circle cx={P} cy={y(s.a)} r={4.5} className={up ? "fill-success" : "fill-destructive"} />
                <circle cx={W - P} cy={y(s.b)} r={4.5} className={up ? "fill-success" : "fill-destructive"} />
                <text x={P - 8} y={y(s.a) + 4} textAnchor="end" className="fill-muted-foreground text-[10px]">{s.name} {s.a}</text>
                <text x={W - P + 8} y={y(s.b) + 4} className="fill-muted-foreground text-[10px]">{s.b}</text>
              </g>
            );
          })}
          <text x={P} y={H - 2} textAnchor="middle" className="fill-foreground text-[10px] font-semibold">{periods[0]}</text>
          <text x={W - P} y={H - 2} textAnchor="middle" className="fill-foreground text-[10px] font-semibold">{periods[1]}</text>
        </svg>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {cur ? `${cur.name}: ${cur.a} to ${cur.b} (${cur.b >= cur.a ? "+" : "−"}${Math.abs(cur.b - cur.a)} pts)` : "Tap a line."}
        </p>
      </div>
    );
  }
);
SlopeChart.displayName = "SlopeChart";

export { SlopeChart };
