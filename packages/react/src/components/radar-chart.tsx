"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";
import { SERIES_CLASSES, SERIES_STROKES } from "./chart5-utils";

export interface RadarSeries {
  name: string;
  values: number[];
}
export interface RadarChartProps extends Omit<LoaderBaseProps, "children"> {
  axes: string[];
  series: RadarSeries[];
  /** Value at the outer ring. Defaults to the largest value. */
  max?: number;
  rings?: number;
}

/** Radar (spider) chart with one polygon per series. */
export const RadarChart = React.forwardRef<HTMLDivElement, RadarChartProps>(({ axes, series, max, rings = 4, className, label = "Radar chart", ...props }, ref) => {
  const n = axes.length;
  const top = max ?? Math.max(1, ...series.flatMap((s) => s.values));
  const R = 70; const C = 100;
  const pt = (i: number, r: number) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [C + r * Math.cos(a), C + r * Math.sin(a)] as const; };
  const poly = (vals: number[]) => axes.map((_, i) => pt(i, (Math.min(vals[i] ?? 0, top) / top) * R).join(",")).join(" ");
  return (
    <div ref={ref} role="img" aria-label={label + ": " + series.map((s) => `${s.name} ${axes.map((a, i) => `${a} ${s.values[i] ?? 0}`).join(", ")}`).join("; ")} className={cn("box-border w-full max-w-xs", className)} {...props}>
      <svg viewBox="0 0 200 200" className="block h-auto w-full" aria-hidden="true">
        {Array.from({ length: rings }, (_, k) => (
          <polygon key={k} points={axes.map((_, i) => pt(i, (R * (k + 1)) / rings).join(",")).join(" ")} fill="none" className="stroke-border" strokeWidth="1" />
        ))}
        {axes.map((a, i) => { const [x, y] = pt(i, R); const [lx, ly] = pt(i, R + 14); return (<g key={a}><line x1={C} y1={C} x2={x} y2={y} className="stroke-border" strokeWidth="1" /><text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-[9px]">{a}</text></g>); })}
        {series.map((s, k) => (
          <motion.polygon key={s.name} points={poly(s.values)} className={cn(SERIES_CLASSES[k % 5], SERIES_STROKES[k % 5])} fillOpacity={0.2} strokeWidth="1.5" strokeLinejoin="round" style={{ transformOrigin: `${C}px ${C}px` }} initial={{ scale: 0.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...springSoft, delay: k * 0.08 }} />
        ))}
      </svg>
      <ul className="m-0 flex list-none flex-wrap justify-center gap-3 p-0 text-xs text-muted-foreground">
        {series.map((s, k) => (<li key={s.name} className="flex items-center gap-1.5"><span aria-hidden="true" className={cn("h-2 w-2 rounded-full", SERIES_CLASSES[k % 5].replace("fill-", "bg-"))} />{s.name}</li>))}
      </ul>
    </div>
  );
});
RadarChart.displayName = "RadarChart";
