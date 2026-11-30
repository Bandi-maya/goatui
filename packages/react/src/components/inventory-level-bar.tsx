"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface InventoryLevelBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  sku?: string;
  name?: string;
  onHand?: number;
  reorderPoint?: number;
  maxLevel?: number;
  daysLeftLabel?: string;
  onReorder?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const InventoryLevelBar = React.forwardRef<HTMLDivElement, InventoryLevelBarProps>(
  ({
    sku = "SKU-10294",
    name = "M8 hex bolts, box of 100",
    onHand = 320,
    reorderPoint = 250,
    maxLevel = 800,
    daysLeftLabel = "~9 days at current usage",
    onReorder,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const pct = Math.min(100, Math.round((onHand / maxLevel) * 100));
    const rpPct = Math.min(100, Math.round((reorderPoint / maxLevel) * 100));
    const below = onHand <= reorderPoint;

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border bg-card p-4 shadow-sm", below ? "border-warning/50" : "border-border", className)} {...props}>
        <div className="flex items-baseline justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight">{name}</p>
            <p className="text-[11px] tabular-nums text-muted-foreground">{sku}</p>
          </div>
          <p className={cn("shrink-0 text-sm font-bold tabular-nums", below ? "text-warning" : "text-foreground")}>{onHand} units</p>
        </div>
        <div className="relative mt-3">
          <div className="h-2.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={onHand} aria-valuemin={0} aria-valuemax={maxLevel} aria-label={`Stock level for ${name}`}>
            <motion.div
              className={cn("h-full rounded-full", below ? "bg-warning" : "bg-success")}
              initial={reduce ? false : { width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={reduce ? { duration: 0 } : SPRING}
            />
          </div>
          <span
            aria-hidden
            className="absolute -top-1 h-4 w-0.5 rounded-full bg-foreground/60"
            style={{ left: `${rpPct}%` }}
          />
          <span className="absolute -bottom-4 -translate-x-1/2 text-[10px] tabular-nums text-muted-foreground" style={{ left: `${rpPct}%` }}>
            reorder at {reorderPoint}
          </span>
        </div>
        <div className="mt-6 flex items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">{below ? "Below reorder point - order soon." : daysLeftLabel}</p>
          {below ? <Button size="sm" onClick={onReorder}>Reorder</Button> : null}
        </div>
      </div>
    );
  }
);
InventoryLevelBar.displayName = "InventoryLevelBar";

export { InventoryLevelBar };
