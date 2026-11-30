"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface WaterfallStep {
  label: string;
  /** Change amount. For a total, used only as the starting value when nothing precedes it. */
  value: number;
  /** Draw as a running total from zero. */
  total?: boolean;
}
export interface WaterfallChartProps extends Omit<LoaderBaseProps, "children"> {
  steps: WaterfallStep[];
  height?: number;
}

/** Waterfall of increases and decreases between totals. */
export const WaterfallChart = React.forwardRef<HTMLDivElement, WaterfallChartProps>(({ steps, height = 160, className, label = "Waterfall chart", ...props }, ref) => {
  let run = 0;
  const bars = steps.map((s) => {
    if (s.total) { if (run === 0) run = s.value; return { s, from: 0, to: run }; }
    const from = run; run += s.value; return { s, from, to: run };
  });
  const hi = Math.max(1, ...bars.flatMap((b) => [b.from, b.to]));
  const lo = Math.min(0, ...bars.flatMap((b) => [b.from, b.to]));
  const W = 100; const pad = 14; const H = height;
  const y = (v: number) => 6 + ((hi - v) / (hi - lo || 1)) * (H - pad - 12);
  const bw = W / bars.length;
  return (
    <div ref={ref} role="img" aria-label={label + ": " + bars.map((b) => `${b.s.label} ${b.s.total ? b.to : b.s.value}`).join(", ")} className={cn("box-border w-full max-w-md", className)} {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible" preserveAspectRatio="none" aria-hidden="true" style={{ height }}>
        <line x1="0" x2={W} y1={y(0)} y2={y(0)} className="stroke-border" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        {bars.map((b, i) => {
          const top = y(Math.max(b.from, b.to)); const h = Math.max(1, Math.abs(y(b.from) - y(b.to)));
          const cls = b.s.total ? "fill-primary" : b.s.value >= 0 ? "fill-success" : "fill-destructive";
          return (
            <motion.rect key={b.s.label} x={i * bw + bw * 0.15} width={bw * 0.7} y={top} height={h} rx="1" className={cls} style={{ transformOrigin: `center ${y(b.from)}px`, transformBox: "view-box" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ ...springSoft, delay: i * 0.05 }} />
          );
        })}
      </svg>
      <div className="mt-1 grid text-center text-[10px] text-muted-foreground" style={{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }}>
        {bars.map((b) => <span key={b.s.label} className="truncate">{b.s.label}</span>)}
      </div>
    </div>
  );
});
WaterfallChart.displayName = "WaterfallChart";
