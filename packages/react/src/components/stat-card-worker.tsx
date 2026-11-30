"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StatSeriesWorker {
  /** Range key shown on the chip, for example "1D". */
  range: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  points: readonly number[];
}

export interface StatCardPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  series: readonly StatSeriesWorker[];
  footerLeft?: string;
  footerRight?: string;
  range?: string;
  defaultRange?: string;
  onRangeChange?: (range: string) => void;
}

const W = 260;
const H = 72;

/** A headline number with range chips that swap the value, delta and sparkline. */
const StatCardWorker = React.forwardRef<HTMLDivElement, StatCardPropsWorker>(
  ({ title, series, footerLeft, footerRight, range, defaultRange, onRangeChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultRange ?? series[0]?.range);
    const current = range ?? inner;
    const s = series.find((x) => x.range === current) ?? series[0];
    if (!s) return null;
    const max = Math.max(...s.points, 1);
    const pts = s.points.map((p, i) => `${(i / Math.max(1, s.points.length - 1)) * W},${H - (p / max) * (H - 4) - 2}`).join(" ");
    return (
      <div ref={ref} className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          <div className="flex gap-1" role="group" aria-label="Range">
            {series.map((r) => (
              <button
                type="button"
                key={r.range}
                aria-pressed={r.range === s.range}
                onClick={() => {
                  if (range === undefined) setInner(r.range);
                  onRangeChange?.(r.range);
                }}
                className={cn(
                  "min-h-11 min-w-11 rounded-full text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  r.range === s.range ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary"
                )}
              >
                {r.range}
              </button>
            ))}
          </div>
        </div>
        <strong className="mt-2 block text-3xl font-bold tabular-nums tracking-tight">{s.value}</strong>
        <span className={cn("text-xs font-semibold", s.trend === "up" ? "text-success" : "text-destructive")}>{s.delta}</span>
        <svg className={cn("mt-3 h-[72px] w-full", s.trend === "up" ? "text-success" : "text-destructive")} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`Sparkline for ${s.range}`}>
          <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {footerLeft || footerRight ? (
          <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
            <span>{footerLeft}</span>
            <span>{footerRight}</span>
          </div>
        ) : null}
      </div>
    );
  }
);
StatCardWorker.displayName = "StatCardWorker";

export { StatCardWorker };
