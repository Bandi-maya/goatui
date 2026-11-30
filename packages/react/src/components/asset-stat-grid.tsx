"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface AssetStat {
  label: string;
  value: string;
  detail?: string;
}

export interface AssetStatGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  asset?: string;
  stats?: AssetStat[];
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const DEFAULT_STATS: AssetStat[] = [
  { label: "Market cap", value: "₹136.2T", detail: "Rank #1" },
  { label: "24h volume", value: "₹4.1T", detail: "+8.3%" },
  { label: "Circulating supply", value: "19.8M BTC", detail: "94% of max" },
  { label: "All-time high", value: "₹73.8L", detail: "Mar 2026" },
];

const AssetStatGrid = React.forwardRef<HTMLDivElement, AssetStatGridProps>(
  ({ asset = "Bitcoin", stats = DEFAULT_STATS, className, ...props }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[340px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <span className="text-sm font-semibold">{asset} stats</span>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { ...SPRING, delay: i * 0.05 }}
              className="rounded-xl bg-muted p-2.5"
            >
              <span className="block text-[10px] text-muted-foreground">{stat.label}</span>
              <span className="block text-sm font-bold tabular-nums">{stat.value}</span>
              {stat.detail && <span className="block text-[10px] text-muted-foreground/80">{stat.detail}</span>}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }
);
AssetStatGrid.displayName = "AssetStatGrid";

export { AssetStatGrid };
