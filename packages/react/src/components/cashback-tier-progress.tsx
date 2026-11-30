"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, WalletIcon } from "../lib/icons";

export interface CashbackTier {
  name: string;
  rateLabel: string;
  threshold: number;
}

export interface CashbackTierProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  spent?: number;
  currency?: string;
  tiers?: CashbackTier[];
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const DEFAULT_TIERS: CashbackTier[] = [
  { name: "Silver", rateLabel: "1%", threshold: 0 },
  { name: "Gold", rateLabel: "2%", threshold: 25000 },
  { name: "Platinum", rateLabel: "5%", threshold: 75000 },
];

const CashbackTierProgress = React.forwardRef<HTMLDivElement, CashbackTierProgressProps>(
  ({ spent = 42500, currency = "₹", tiers = DEFAULT_TIERS, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const currentIdx = tiers.reduce((acc, t, i) => (spent >= t.threshold ? i : acc), 0);
    const current = tiers[currentIdx];
    const next = tiers[currentIdx + 1];
    const pct = next ? Math.min(100, Math.round(((spent - current.threshold) / (next.threshold - current.threshold)) * 100)) : 100;

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning/15 text-warning">
            <WalletIcon className="h-4 w-4" />
          </span>
          {current.name} tier - {current.rateLabel} cashback
        </span>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <motion.div
            className="h-full rounded-full bg-warning"
            initial={reduce ? false : { width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={reduce ? { duration: 0 } : SPRING}
          />
        </div>
        <span className="mt-1.5 block text-[11px] text-muted-foreground">
          {next
            ? `${currency}${(next.threshold - spent).toLocaleString("en-IN")} more spend to reach ${next.name} (${next.rateLabel})`
            : "Top tier reached"}
        </span>
        <ul className="mt-3 space-y-1">
          {tiers.map((t, i) => (
            <li key={t.name} className="flex items-center gap-2 text-xs">
              <span className={cn(
                "flex h-4.5 w-4.5 items-center justify-center rounded-full",
                i <= currentIdx ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground/60"
              )}>
                {i <= currentIdx && <CheckIcon className="h-2.5 w-2.5" />}
              </span>
              <span className={cn(i === currentIdx ? "font-semibold text-foreground" : "text-muted-foreground")}>{t.name}</span>
              <span className="ml-auto tabular-nums text-muted-foreground">{t.rateLabel} from {currency}{t.threshold.toLocaleString("en-IN")}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
CashbackTierProgress.displayName = "CashbackTierProgress";

export { CashbackTierProgress };
