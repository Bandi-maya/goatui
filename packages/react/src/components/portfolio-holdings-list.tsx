"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TrendingDownIcon, TrendingUpIcon } from "../lib/icons";

export interface Holding {
  id: string;
  symbol: string;
  name: string;
  units: number;
  value: number;
  /** Signed day change percent. */
  changePct: number;
  tint?: string;
}

export interface PortfolioHoldingsListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  holdings?: Holding[];
  currency?: string;
  onOpen?: (id: string) => void;
}

const DEFAULT_HOLDINGS: Holding[] = [
  { id: "h1", symbol: "NIFTYBEES", name: "Nippon India ETF", units: 40, value: 1180.2, changePct: 0.8, tint: "hsl(221 60% 90%)" },
  { id: "h2", symbol: "HDFCBANK", name: "HDFC Bank", units: 12, value: 305.1, changePct: -1.2, tint: "hsl(160 50% 88%)" },
  { id: "h3", symbol: "AAPL", name: "Apple Inc", units: 3, value: 702.4, changePct: 2.1, tint: "hsl(240 8% 88%)" },
  { id: "h4", symbol: "GOLDBEES", name: "Gold ETF", units: 20, value: 402.0, changePct: 0.3, tint: "hsl(38 80% 86%)" },
];

/** Portfolio holdings with day-change chips and an allocation total. */
const PortfolioHoldingsList = React.forwardRef<HTMLDivElement, PortfolioHoldingsListProps>(
  ({ holdings = DEFAULT_HOLDINGS, currency = "$", onOpen, className, ...props }, ref) => {
    const total = holdings.reduce((s, h) => s + h.value, 0);
    const dayChange = holdings.reduce((s, h) => s + (h.value * h.changePct) / 100, 0);
    const up = dayChange >= 0;

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h3 className="text-base font-bold">Holdings</h3>
            <p className="text-xs text-muted-foreground">
              <b className="tabular-nums text-foreground">
                {currency}
                {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </b>{" "}
              invested
            </p>
          </div>
          <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums", up ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive")}>
            {up ? <TrendingUpIcon className="h-3 w-3" /> : <TrendingDownIcon className="h-3 w-3" />}
            {up ? "+" : ""}
            {currency}
            {Math.abs(dayChange).toFixed(2)} today
          </span>
        </div>
        <ul className="divide-y divide-border">
          {holdings.map((h) => {
            const hUp = h.changePct >= 0;
            return (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => onOpen?.(h.id)}
                  className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[10px] font-bold" style={{ backgroundColor: h.tint }}>
                    {h.symbol.slice(0, 4)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{h.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {h.units} units · {h.symbol}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block text-sm font-bold tabular-nums">
                      {currency}
                      {h.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                    <span className={cn("text-xs font-semibold tabular-nums", hUp ? "text-success" : "text-destructive")}>
                      {hUp ? "+" : ""}
                      {h.changePct.toFixed(1)}%
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
PortfolioHoldingsList.displayName = "PortfolioHoldingsList";

export { PortfolioHoldingsList };
