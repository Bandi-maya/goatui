"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface Candle {
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
}
export interface CandlestickChartProps extends Omit<LoaderBaseProps, "children"> {
  candles: Candle[];
  height?: number;
}

/** Candlestick chart: green when close is above open, red when below. */
export const CandlestickChart = React.forwardRef<HTMLDivElement, CandlestickChartProps>(({ candles, height = 160, className, label = "Candlestick chart", ...props }, ref) => {
  const [hot, setHot] = React.useState<number | null>(null);
  const hi = Math.max(...candles.map((c) => c.high), 1);
  const lo = Math.min(...candles.map((c) => c.low), hi - 1);
  const W = 200; const H = 100; const bw = W / Math.max(1, candles.length);
  const y = (v: number) => 4 + ((hi - v) / (hi - lo || 1)) * (H - 8);
  const c = hot !== null ? candles[hot] : null;
  return (
    <div ref={ref} role="img" aria-label={label + ": " + candles.map((k) => `${k.label} open ${k.open} close ${k.close}`).join(", ")} className={cn("box-border w-full max-w-md", className)} {...props}>
      <div className="h-4 text-[11px] tabular-nums text-muted-foreground">{c ? `${c.label}  O ${c.open}  H ${c.high}  L ${c.low}  C ${c.close}` : ""}</div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block w-full" style={{ height }}>
        {[0.25, 0.5, 0.75].map((t) => (<line key={t} x1="0" x2={W} y1={H * t} y2={H * t} className="stroke-border" strokeWidth="1" vectorEffect="non-scaling-stroke" />))}
        {candles.map((k, i) => {
          const up = k.close >= k.open; const cx = i * bw + bw / 2;
          const cls = up ? "success" : "destructive";
          return (
            <motion.g key={k.label} className={up ? "text-success" : "text-destructive"} style={{ transformOrigin: `${cx}px ${y((k.high + k.low) / 2)}px`, transformBox: "view-box" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ ...springSoft, delay: i * 0.03 }} onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)}>
              <rect x={i * bw} width={bw} y="0" height={H} fill="transparent" />
              <line x1={cx} x2={cx} y1={y(k.high)} y2={y(k.low)} stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" data-tone={cls} />
              <rect x={cx - bw * 0.3} width={bw * 0.6} y={y(Math.max(k.open, k.close))} height={Math.max(1, Math.abs(y(k.open) - y(k.close)))} fill="currentColor" rx="0.5" />
            </motion.g>
          );
        })}
      </svg>
      <div className="mt-1 grid text-center text-[10px] text-muted-foreground" style={{ gridTemplateColumns: `repeat(${candles.length}, minmax(0, 1fr))` }}>
        {candles.map((k) => <span key={k.label} className="truncate">{k.label}</span>)}
      </div>
    </div>
  );
});
CandlestickChart.displayName = "CandlestickChart";
