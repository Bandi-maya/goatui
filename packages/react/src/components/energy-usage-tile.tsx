"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TrendingDownIcon, TrendingUpIcon, ZapIcon } from "../lib/icons";

export interface EnergyUsageTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  todayKwh?: number;
  weekKwh?: number[];
  deltaPct?: number;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

const EnergyUsageTile = React.forwardRef<HTMLDivElement, EnergyUsageTileProps>(
  ({ todayKwh = 2.4, weekKwh = [3.1, 2.8, 3.4, 2.2, 2.9, 4.1, 2.4], deltaPct = -12, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const max = Math.max(...weekKwh, 0.1);
    const down = deltaPct <= 0;

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[220px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <ZapIcon className="h-3.5 w-3.5 text-warning" />
          Energy today
        </span>
        <span className="mt-1 flex items-baseline gap-1">
          <span className="text-2xl font-bold tabular-nums">{todayKwh.toFixed(1)}</span>
          <span className="text-xs text-muted-foreground">kWh</span>
        </span>
        <div className="mt-3 flex h-12 items-end gap-1" role="img" aria-label="Usage for the last 7 days">
          {weekKwh.map((v, i) => (
            <motion.span
              key={i}
              className={cn("flex-1 rounded-sm", i === weekKwh.length - 1 ? "bg-primary" : "bg-primary/25")}
              initial={reduce ? false : { height: 0 }}
              animate={{ height: `${Math.max(8, (v / max) * 100)}%` }}
              transition={reduce ? { duration: 0 } : { ...SPRING, delay: i * 0.03 }}
              title={`${DAYS[i]}: ${v.toFixed(1)} kWh`}
            />
          ))}
        </div>
        <span className={cn("mt-2 flex items-center gap-1 text-[11px]", down ? "text-success" : "text-warning")}>
          {down ? <TrendingDownIcon className="h-3 w-3" /> : <TrendingUpIcon className="h-3 w-3" />}
          {Math.abs(deltaPct)}% {down ? "less" : "more"} than yesterday
        </span>
      </div>
    );
  }
);
EnergyUsageTile.displayName = "EnergyUsageTile";

export { EnergyUsageTile };
