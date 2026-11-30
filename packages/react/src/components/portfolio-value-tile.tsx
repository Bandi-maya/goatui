"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TrendingDownIcon, TrendingUpIcon } from "../lib/icons";

export type PortfolioRange = "1D" | "1W" | "1M" | "1Y";

export interface PortfolioValueTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRangeChange" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  value?: number;
  currency?: string;
  changes?: Record<PortfolioRange, number>;
  onRangeChange?: (range: PortfolioRange) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const RANGES: PortfolioRange[] = ["1D", "1W", "1M", "1Y"];

const PortfolioValueTile = React.forwardRef<HTMLDivElement, PortfolioValueTileProps>(
  ({ value = 482350, currency = "₹", changes = { "1D": 1.8, "1W": -2.4, "1M": 6.1, "1Y": 34.5 }, onRangeChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [range, setRange] = React.useState<PortfolioRange>("1D");
    const change = changes[range];
    const up = change >= 0;

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[300px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <span className="text-[11px] text-muted-foreground">Portfolio value</span>
        <span className="block text-3xl font-bold tabular-nums">
          {currency}{value.toLocaleString("en-IN")}
        </span>
        <motion.span
          key={range}
          initial={reduce ? false : { opacity: 0.4, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
          className={cn("mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums", up ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive")}
        >
          {up ? <TrendingUpIcon className="h-3 w-3" /> : <TrendingDownIcon className="h-3 w-3" />}
          {up ? "+" : ""}{change}% {range}
        </motion.span>
        <div className="mt-3 flex gap-1 rounded-xl bg-muted p-1" role="radiogroup" aria-label="Performance range">
          {RANGES.map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={range === r}
              onClick={() => {
                setRange(r);
                onRangeChange?.(r);
              }}
              className={cn(
                "flex-1 rounded-lg py-1 text-[11px] font-semibold transition-colors",
                range === r ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    );
  }
);
PortfolioValueTile.displayName = "PortfolioValueTile";

export { PortfolioValueTile };
