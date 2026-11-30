"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { StarIcon, TrendingDownIcon, TrendingUpIcon } from "../lib/icons";

export interface WatchlistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  symbol?: string;
  name?: string;
  priceLabel?: string;
  changePct?: number;
  spark?: number[];
  starred?: boolean;
  onStar?: (starred: boolean) => void;
  onSelect?: () => void;
}

function sparkPath(values: number[], w: number, h: number): string {
  if (values.length < 2) return "";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  return values
    .map((v, i) => `${i === 0 ? "M" : "L"}${((i / (values.length - 1)) * w).toFixed(1)},${(h - ((v - min) / span) * (h - 2) - 1).toFixed(1)}`)
    .join(" ");
}

const WatchlistRow = React.forwardRef<HTMLDivElement, WatchlistRowProps>(
  ({ symbol = "ETH", name = "Ethereum", priceLabel = "₹2,94,180", changePct = -1.9, spark = [42, 44, 43, 46, 45, 47, 44, 43, 41, 42], starred = false, onStar, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [isStarred, setIsStarred] = React.useState(starred);
    const up = changePct >= 0;

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <motion.button
          type="button"
          whileTap={reduce ? undefined : { scale: 0.85 }}
          aria-label={isStarred ? `Unstar ${symbol}` : `Star ${symbol}`}
          aria-pressed={isStarred}
          onClick={() => {
            const next = !isStarred;
            setIsStarred(next);
            onStar?.(next);
          }}
          className={cn("transition-colors", isStarred ? "text-warning" : "text-muted-foreground/40 hover:text-muted-foreground")}
        >
          <StarIcon className={cn("h-4 w-4", isStarred && "[&>path]:fill-current")} />
        </motion.button>
        <button type="button" onClick={onSelect} className="flex min-w-0 flex-1 items-center gap-3 text-left" aria-label={`Open ${name}`}>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{symbol}</span>
            <span className="text-[11px] text-muted-foreground">{name}</span>
          </span>
          <svg width="72" height="28" viewBox="0 0 72 28" role="img" aria-label={`${symbol} 7 day trend`} className="shrink-0">
            <motion.path
              d={sparkPath(spark, 72, 28)}
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              className={up ? "stroke-success" : "stroke-destructive"}
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8 }}
            />
          </svg>
          <span className="w-24 text-right">
            <span className="block text-sm font-bold tabular-nums">{priceLabel}</span>
            <span className={cn("flex items-center justify-end gap-0.5 text-[11px] font-medium tabular-nums", up ? "text-success" : "text-destructive")}>
              {up ? <TrendingUpIcon className="h-3 w-3" /> : <TrendingDownIcon className="h-3 w-3" />}
              {up ? "+" : ""}{changePct}%
            </span>
          </span>
        </button>
      </div>
    );
  }
);
WatchlistRow.displayName = "WatchlistRow";

export { WatchlistRow };
