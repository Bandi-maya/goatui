"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface HoldingRowProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  symbol?: string;
  name?: string;
  qtyLabel?: string;
  valueLabel?: string;
  allocationPct?: number;
  onSelect?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const HoldingRow = React.forwardRef<HTMLButtonElement, HoldingRowProps>(
  ({ symbol = "BTC", name = "Bitcoin", qtyLabel = "0.0842 BTC", valueLabel = "₹5,12,400", allocationPct = 42, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();

    return (
      <motion.button
        ref={ref}
        type="button"
        whileTap={reduce ? undefined : { scale: 0.99 }}
        onClick={onSelect}
        aria-label={`${name}, ${allocationPct} percent of portfolio`}
        className={cn("w-full max-w-[380px] rounded-2xl border border-border bg-card p-3 text-left shadow-sm transition-colors hover:border-primary/40", className)}
        {...props}
      >
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warning/15 text-[10px] font-bold text-warning">
            {symbol.slice(0, 4)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{name}</span>
            <span className="text-[11px] text-muted-foreground">{qtyLabel}</span>
          </span>
          <span className="text-right">
            <span className="block text-sm font-bold tabular-nums">{valueLabel}</span>
            <span className="text-[11px] tabular-nums text-muted-foreground">{allocationPct}%</span>
          </span>
        </span>
        <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.span
            className="block h-full rounded-full bg-warning"
            initial={reduce ? false : { width: 0 }}
            animate={{ width: `${allocationPct}%` }}
            transition={reduce ? { duration: 0 } : SPRING}
          />
        </span>
      </motion.button>
    );
  }
);
HoldingRow.displayName = "HoldingRow";

export { HoldingRow };
