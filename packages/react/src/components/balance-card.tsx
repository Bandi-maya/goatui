"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { EyeIcon, EyeOffIcon, TrendingDownIcon, TrendingUpIcon } from "../lib/icons";

export interface BalanceCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  balance: number;
  currency?: string;
  /** Signed percent change over the period. */
  changePct?: number;
  periodLabel?: string;
  accountLabel?: string;
  /** 7-14 recent values for the sparkline. */
  spark?: number[];
  onHideChange?: (hidden: boolean) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

/** Account balance card with hide/show, trend chip and an inline sparkline. */
const BalanceCard = React.forwardRef<HTMLDivElement, BalanceCardProps>(
  ({ balance, currency = "$", changePct = 3.2, periodLabel = "vs last month", accountLabel = "Total balance", spark = [40, 44, 41, 52, 49, 58, 62], onHideChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [hidden, setHidden] = React.useState(false);
    const up = changePct >= 0;

    const max = Math.max(...spark);
    const min = Math.min(...spark);
    const range = max - min || 1;
    const W = 120;
    const H = 32;
    const points = spark.map((v, i) => `${(i / (spark.length - 1)) * W},${H - ((v - min) / range) * (H - 4) - 2}`).join(" ");

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{accountLabel}</p>
          <button
            type="button"
            aria-label={hidden ? "Show balance" : "Hide balance"}
            aria-pressed={hidden}
            onClick={() => {
              const next = !hidden;
              setHidden(next);
              onHideChange?.(next);
            }}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {hidden ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
          </button>
        </div>
        <motion.p key={hidden ? "hidden" : "shown"} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? { duration: 0 } : SPRING} className="mt-1 text-3xl font-bold tabular-nums tracking-tight">
          {hidden ? "••••••" : `${currency}${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
        </motion.p>
        <div className="mt-3 flex items-end justify-between">
          <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums", up ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive")}>
            {up ? <TrendingUpIcon className="h-3 w-3" /> : <TrendingDownIcon className="h-3 w-3" />}
            {up ? "+" : ""}
            {changePct.toFixed(1)}%
            <span className="font-normal text-muted-foreground">{periodLabel}</span>
          </span>
          <svg viewBox={`0 0 ${W} ${H}`} className="h-8 w-28" aria-hidden>
            <motion.polyline
              points={points}
              fill="none"
              className={up ? "stroke-success" : "stroke-destructive"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, ease: "easeOut" }}
            />
          </svg>
        </div>
      </div>
    );
  }
);
BalanceCard.displayName = "BalanceCard";

export { BalanceCard };
