"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { PackageIcon } from "../lib/icons";

export interface WarehouseBinTileProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  code?: string;
  zoneLabel?: string;
  itemCount?: number;
  capacity?: number;
  onSelect?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const WarehouseBinTile = React.forwardRef<HTMLButtonElement, WarehouseBinTileProps>(
  ({ code = "A-04-12", zoneLabel = "Zone A - Rack 04", itemCount = 18, capacity = 24, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const pct = capacity > 0 ? Math.round((itemCount / capacity) * 100) : 0;
    const state = pct === 0 ? "empty" : pct >= 90 ? "full" : "ok";
    const bar = state === "empty" ? "bg-muted-foreground/30" : state === "full" ? "bg-warning" : "bg-success";

    return (
      <motion.button
        ref={ref}
        type="button"
        whileTap={reduce ? undefined : { scale: 0.97 }}
        onClick={onSelect}
        aria-label={`Bin ${code}, ${itemCount} of ${capacity} items`}
        className={cn(
          "flex w-full max-w-[160px] flex-col rounded-2xl border bg-card p-3 text-left shadow-sm transition-colors hover:border-primary/40",
          state === "full" ? "border-warning/50" : "border-border",
          className
        )}
        {...props}
      >
        <span className="flex items-center justify-between">
          <span className="font-mono text-sm font-bold tracking-tight">{code}</span>
          <PackageIcon className={cn("h-4 w-4", state === "empty" ? "text-muted-foreground/50" : "text-muted-foreground")} />
        </span>
        <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{zoneLabel}</span>
        <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.span
            className={cn("block h-full rounded-full", bar)}
            initial={reduce ? false : { width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={reduce ? { duration: 0 } : SPRING}
          />
        </span>
        <span className="mt-1 block text-[11px] tabular-nums text-muted-foreground">
          {itemCount}/{capacity} {state === "full" ? "- nearly full" : state === "empty" ? "- empty" : "items"}
        </span>
      </motion.button>
    );
  }
);
WarehouseBinTile.displayName = "WarehouseBinTile";

export { WarehouseBinTile };
