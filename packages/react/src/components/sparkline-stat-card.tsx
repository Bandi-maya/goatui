"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TrendBadge, useCountUp } from "../lib/stat-shared";

export interface SparklineStatCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  /** Final numeric value; counts up on mount. */
  value?: number;
  prefix?: string;
  suffix?: React.ReactNode;
  trend?: string;
  trendType?: "positive" | "negative" | "neutral";
  footer?: React.ReactNode;
  /** Sparkline series. */
  data?: number[];
}

const DEFAULT_DATA = [18, 24, 20, 30, 27, 36, 42];

/** Migration of gallery DataDisplayFamily.StatV16. Count-up value with an animated sparkline. */
export const SparklineStatCard = React.forwardRef<HTMLDivElement, SparklineStatCardProps>(function SparklineStatCard(
  { className, title = "Revenue", value = 48290, prefix = "$", suffix, trend, trendType = "positive", footer, data = DEFAULT_DATA, ...props }, ref
) {
  const reduce = useReducedMotion();
  const total = useCountUp(value, 1.5);
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => `${(i / Math.max(data.length - 1, 1)) * 200},${60 - (v / max) * 56}`).join(" ");

  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</span>
        {trend && <TrendBadge trend={trend} trendType={trendType} className="border-0" />}
      </div>
      <strong className="mt-2 block text-3xl font-black tracking-tight tabular-nums text-foreground">{prefix}{total}{suffix}</strong>
      <svg viewBox="0 0 200 64" preserveAspectRatio="none" className="mt-3 h-14 w-full text-primary" aria-hidden>
        <motion.polyline
          points={pts}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? undefined : ({ pathLength: 0 } as never)}
          animate={{ pathLength: 1 } as never}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
        />
        <motion.circle
          cx="200"
          cy={60 - (data[data.length - 1] / max) * 56}
          r="3.4"
          className="fill-primary"
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2, delay: reduce ? 0 : 1.2 }}
        />
      </svg>
      {footer && <p className="mt-2 text-xs text-muted-foreground">{footer}</p>}
    </div>
  );
});
