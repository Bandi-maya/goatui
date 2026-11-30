"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { linePath, toneStroke, type ChartTone } from "./chart-utils";

export interface LineCrosshairSeries {
  name: string;
  values: number[];
  tone?: ChartTone;
}

const DEFAULT_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DEFAULT_SERIES: LineCrosshairSeries[] = [
  { name: "This year", values: [42, 48, 45, 58, 63, 59, 71, 76, 72, 84, 91, 88], tone: "primary" },
  { name: "Last year", values: [30, 35, 40, 38, 46, 52, 49, 58, 61, 57, 66, 72], tone: "muted" },
];

export interface LineCrosshairChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Series to draw; each can carry its own tone. */
  series?: LineCrosshairSeries[];
  /** X-axis labels, one per point. */
  labels?: string[];
  /** Formats values in the live readout. */
  formatValue?: (v: number) => string;
  "aria-label": string;
}

/** Multi-series line chart with a pointer crosshair, legend toggles and a live readout. */
const LineCrosshairChart = React.forwardRef<HTMLDivElement, LineCrosshairChartProps>(
  ({ series = DEFAULT_SERIES, labels = DEFAULT_LABELS, formatValue = (v) => String(v), className, ...props }, ref) => {
    const [on, setOn] = React.useState<boolean[]>(() => series.map(() => true));
    const [idx, setIdx] = React.useState<number | null>(null);
    const svgRef = React.useRef<SVGSVGElement>(null);
    const W = 560, H = 240, P = 28;
    const n = Math.max(...series.map((s) => s.values.length));
    const step = (W - P * 2) / Math.max(1, n - 1);
    const xAt = (i: number) => P + i * step;
    const move = (e: React.PointerEvent) => {
      const r = svgRef.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      const x = ((e.clientX - r.left) / r.width) * W;
      setIdx(Math.max(0, Math.min(n - 1, Math.round((x - P) / step))));
    };
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="mb-2 flex flex-wrap gap-2">
          {series.map((s, i) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={on[i] ?? true}
              onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-foreground transition-opacity",
                !(on[i] ?? true) && "opacity-40"
              )}
            >
              <span className={cn("h-2 w-2 rounded-full bg-current", toneStroke[s.tone ?? "primary"].replace("stroke-", "text-"))} />
              {s.name}
            </button>
          ))}
        </div>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          onPointerMove={move}
          onPointerLeave={() => setIdx(null)}
        >
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={P} x2={W - P} y1={H - P - f * (H - P * 2)} y2={H - P - f * (H - P * 2)} className="stroke-border" strokeWidth={1} />
          ))}
          {series.map((s, i) => {
            if (!(on[i] ?? true)) return null;
            const max = Math.max(...s.values) * 1.1;
            const pts: [number, number][] = s.values.map((v, j) => [xAt(j), H - P - (v / max) * (H - P * 2)]);
            return <path key={s.name} d={linePath(pts)} fill="none" strokeWidth={2.5} strokeLinecap="round" className={toneStroke[s.tone ?? "primary"]} />;
          })}
          {idx !== null && (
            <g>
              <line x1={xAt(idx)} x2={xAt(idx)} y1={P} y2={H - P} className="stroke-muted-foreground" strokeDasharray="3 3" />
              {series.map((s, i) => {
                if (!(on[i] ?? true) || idx >= s.values.length) return null;
                const max = Math.max(...s.values) * 1.1;
                return (
                  <circle
                    key={s.name}
                    cx={xAt(idx)}
                    cy={H - P - (s.values[idx] / max) * (H - P * 2)}
                    r={4.5}
                    className={toneStroke[s.tone ?? "primary"].replace("stroke-", "fill-")}
                  />
                );
              })}
            </g>
          )}
          {labels.map((m, i) =>
            i % 2 === 0 ? (
              <text key={m + i} x={xAt(i)} y={H - 8} textAnchor="middle" className="fill-muted-foreground text-[10px]">
                {m}
              </text>
            ) : null
          )}
        </svg>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {idx === null
            ? "Hover the chart for exact values."
            : (labels[idx] ?? `#${idx + 1}`) +
              " · " +
              series.filter((_, i) => on[i] ?? true).map((s) => `${s.name} ${formatValue(s.values[idx] ?? 0)}`).join(" · ")}
        </p>
      </div>
    );
  }
);
LineCrosshairChart.displayName = "LineCrosshairChart";

export { LineCrosshairChart };
