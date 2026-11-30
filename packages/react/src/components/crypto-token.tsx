"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** One candle: open, high, low, close. */
export type Candle = readonly [open: number, high: number, low: number, close: number];

export interface CryptoTimeframe {
  key: string;
  candles: readonly Candle[];
}

export interface CryptoTokenProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name: string;
  pair: string;
  price: string;
  change: string;
  changeTrend?: "up" | "down";
  timeframes: readonly CryptoTimeframe[];
  timeframe?: string;
  defaultTimeframe?: string;
  onTimeframeChange?: (key: string) => void;
  alert?: boolean;
  defaultAlert?: boolean;
  onAlertChange?: (on: boolean) => void;
}

/** A price card with a candle chart, timeframe chips and an alert bell. */
const CryptoToken = React.forwardRef<HTMLDivElement, CryptoTokenProps>(
  (
    { name, pair, price, change, changeTrend = "up", timeframes, timeframe, defaultTimeframe, onTimeframeChange, alert, defaultAlert = false, onAlertChange, className, ...props },
    ref
  ) => {
    const [innerTf, setInnerTf] = React.useState(defaultTimeframe ?? timeframes[0]?.key);
    const [innerAlert, setInnerAlert] = React.useState(defaultAlert);
    const tf = timeframes.find((t) => t.key === (timeframe ?? innerTf)) ?? timeframes[0];
    const bell = alert ?? innerAlert;
    if (!tf) return null;
    const lo = Math.min(...tf.candles.map((c) => c[2]));
    const hi = Math.max(...tf.candles.map((c) => c[1]));
    const span = hi - lo || 1;
    const y = (v: number) => 84 - ((v - lo) / span) * 76 - 4;
    return (
      <div ref={ref} className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-primary/15 text-primary">◎</span>
          <div className="flex-1">
            <strong className="block leading-tight">{name}</strong>
            <span className="text-xs text-muted-foreground">{pair}</span>
          </div>
          <button
            type="button"
            aria-pressed={bell}
            aria-label={bell ? "Price alert on" : "Set price alert"}
            onClick={() => {
              if (alert === undefined) setInnerAlert(!bell);
              onAlertChange?.(!bell);
            }}
            className={cn("grid size-11 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", bell ? "text-warning" : "text-muted-foreground")}
          >
            <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" fill={bell ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M8 1.5a4.2 4.2 0 0 0-4.2 4.2c0 3-.9 4-1.6 4.7-.3.3-.1.8.4.8h10.8c.5 0 .7-.5.4-.8-.7-.7-1.6-1.7-1.6-4.7A4.2 4.2 0 0 0 8 1.5Z" />
              <path d="M6.4 13.2a1.7 1.7 0 0 0 3.2 0" fill="none" />
            </svg>
          </button>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <strong className="text-3xl font-bold tabular-nums">{price}</strong>
          <span className={cn("text-xs font-semibold", changeTrend === "up" ? "text-success" : "text-destructive")}>{changeTrend === "up" ? "▲" : "▼"} {change}</span>
        </div>
        <svg className="mt-3 h-24 w-full" viewBox="0 0 240 90" role="img" aria-label={`Candle chart, ${tf.key}`}>
          {tf.candles.map((c, i) => {
            const x = 12 + i * 29;
            const up = c[3] >= c[0];
            return (
              <g key={`${tf.key}-${i}`} className={up ? "text-success" : "text-destructive"} fill="currentColor" stroke="currentColor">
                <line x1={x + 6} y1={y(c[1])} x2={x + 6} y2={y(c[2])} strokeWidth="1.5" />
                <rect x={x} y={y(Math.max(c[0], c[3]))} width="12" height={Math.max(3, Math.abs(y(c[0]) - y(c[3])))} rx="2" stroke="none" />
              </g>
            );
          })}
        </svg>
        <div className="mt-2 flex gap-1" role="group" aria-label="Timeframe">
          {timeframes.map((t) => (
            <button
              type="button"
              key={t.key}
              aria-pressed={t.key === tf.key}
              onClick={() => {
                if (timeframe === undefined) setInnerTf(t.key);
                onTimeframeChange?.(t.key);
              }}
              className={cn(
                "min-h-11 min-w-11 flex-1 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                t.key === tf.key ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary"
              )}
            >
              {t.key}
            </button>
          ))}
        </div>
      </div>
    );
  }
);
CryptoToken.displayName = "CryptoToken";

export { CryptoToken };
