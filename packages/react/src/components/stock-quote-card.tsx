"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StockPeriod {
  /** Tab label, e.g. "1D". */
  label: string;
  /** Price series for the sparkline. */
  values: readonly number[];
  /** Period change in percent. */
  changePct: number;
  low: number;
  high: number;
}

export interface StockQuoteCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  symbol: string;
  /** Subtitle, e.g. "Acme Corp - NSE". */
  name?: string;
  /** Price formatter. */
  formatPrice?: (n: number) => string;
  periods: readonly StockPeriod[];
  period?: string;
  defaultPeriod?: string;
  onPeriodChange?: (period: string) => void;
  watching?: boolean;
  defaultWatching?: boolean;
  onWatchingChange?: (watching: boolean) => void;
}

/** A quote card with sparkline, day-range track, period tabs and a watchlist star. */
const StockQuoteCard = React.forwardRef<HTMLDivElement, StockQuoteCardProps>(
  (
    {
      symbol,
      name,
      formatPrice = (n) => n.toFixed(2),
      periods,
      period,
      defaultPeriod,
      onPeriodChange,
      watching,
      defaultWatching = false,
      onWatchingChange,
      className,
      ...props
    },
    ref
  ) => {
    const [innerP, setInnerP] = React.useState(defaultPeriod ?? periods[0]?.label ?? "");
    const cur = period ?? innerP;
    const [innerW, setInnerW] = React.useState(defaultWatching);
    const isWatching = watching ?? innerW;
    const meta = periods.find((p) => p.label === cur) ?? periods[0];
    if (!meta) return null;
    const vals = meta.values;
    const price = vals[vals.length - 1];
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const pts = vals.map((v, i) => `${(i / Math.max(1, vals.length - 1)) * 100},${36 - ((v - min) / (max - min || 1)) * 30}`).join(" ");
    const up = meta.changePct >= 0;
    const pos = ((price - meta.low) / Math.max(1e-9, meta.high - meta.low)) * 100;
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-foreground">{symbol}</h3>
            {name && <span className="text-[11px] text-muted-foreground">{name}</span>}
          </div>
          <button
            type="button"
            aria-pressed={isWatching}
            aria-label={isWatching ? "Remove from watchlist" : "Add to watchlist"}
            onClick={() => {
              if (watching === undefined) setInnerW(!isWatching);
              onWatchingChange?.(!isWatching);
            }}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isWatching ? "text-primary" : "text-muted-foreground"
            )}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill={isWatching ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </button>
        </header>
        <div className="mt-2 flex items-baseline gap-2">
          <strong className="text-xl font-black tabular-nums text-foreground">{formatPrice(price)}</strong>
          <span className={cn("flex items-center gap-0.5 text-xs font-bold tabular-nums", up ? "text-primary" : "text-destructive")}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {up ? <path d="m18 15-6-6-6 6" /> : <path d="m6 9 6 6 6-6" />}
            </svg>
            {Math.abs(meta.changePct).toFixed(1)}%
          </span>
        </div>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" className="mt-2 h-14 w-full">
          <polyline points={pts} fill="none" className="stroke-primary" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div role="img" aria-label={`Range ${formatPrice(meta.low)} to ${formatPrice(meta.high)}, now ${formatPrice(price)}`} className="mt-1">
          <span className="relative block h-1 rounded-full bg-muted">
            <span className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-primary shadow" style={{ left: pos + "%" }} />
          </span>
          <span className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground">
            <span>{formatPrice(meta.low)}</span>
            <span>{formatPrice(meta.high)}</span>
          </span>
        </div>
        <div role="tablist" aria-label="Period" className="mt-2 flex gap-1">
          {periods.map((p) => (
            <button
              key={p.label}
              type="button"
              role="tab"
              aria-selected={cur === p.label}
              onClick={() => {
                if (period === undefined) setInnerP(p.label);
                onPeriodChange?.(p.label);
              }}
              className={cn(
                "flex h-11 flex-1 items-center justify-center rounded-md text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                cur === p.label ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-2 text-[11px] text-muted-foreground">
          {isWatching ? "On your watchlist." : "Not on your watchlist."} Showing {cur}.
        </p>
      </div>
    );
  }
);
StockQuoteCard.displayName = "StockQuoteCard";

export { StockQuoteCard };
