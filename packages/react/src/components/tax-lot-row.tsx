"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TrendingDownIcon, TrendingUpIcon } from "../lib/icons";

export interface TaxLotRowProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  asset?: string;
  acquiredLabel?: string;
  qtyLabel?: string;
  costBasisLabel?: string;
  valueLabel?: string;
  gainPct?: number;
  longTerm?: boolean;
  onSelect?: () => void;
}

const TaxLotRow = React.forwardRef<HTMLButtonElement, TaxLotRowProps>(
  ({ asset = "BTC", acquiredLabel = "12 Jan 2025", qtyLabel = "0.05 BTC", costBasisLabel = "₹2,10,000", valueLabel = "₹3,45,600", gainPct = 64.6, longTerm = true, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const gain = gainPct >= 0;

    return (
      <motion.button
        ref={ref}
        type="button"
        whileTap={reduce ? undefined : { scale: 0.99 }}
        onClick={onSelect}
        aria-label={`${asset} lot from ${acquiredLabel}, ${gainPct} percent ${gain ? "gain" : "loss"}`}
        className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left shadow-sm transition-colors hover:border-primary/40", className)}
        {...props}
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5">
            <span className="text-sm font-semibold">{asset} lot</span>
            <span className={cn("rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide", longTerm ? "bg-success/15 text-success" : "bg-warning/15 text-warning")}>
              {longTerm ? "Long term" : "Short term"}
            </span>
          </span>
          <span className="mt-0.5 block text-[11px] text-muted-foreground">
            {qtyLabel} - bought {acquiredLabel} at {costBasisLabel}
          </span>
        </span>
        <span className="text-right">
          <span className="block text-sm font-bold tabular-nums">{valueLabel}</span>
          <span className={cn("flex items-center justify-end gap-0.5 text-[11px] font-medium tabular-nums", gain ? "text-success" : "text-destructive")}>
            {gain ? <TrendingUpIcon className="h-3 w-3" /> : <TrendingDownIcon className="h-3 w-3" />}
            {gain ? "+" : ""}{gainPct}%
          </span>
        </span>
      </motion.button>
    );
  }
);
TaxLotRow.displayName = "TaxLotRow";

export { TaxLotRow };
