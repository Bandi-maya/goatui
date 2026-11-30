"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TrendBadge, useCountUp } from "../lib/stat-shared";

export interface TrendBarsDatum {
  label: string;
  value: number;
}

export interface TrendBarsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  value?: number;
  trend?: string;
  trendType?: "positive" | "negative" | "neutral";
  data?: TrendBarsDatum[];
  /** Multiplier for the hover tooltip value. */
  tooltipScale?: number;
  ariaChartLabel?: string;
}

const DEFAULT_WEEK: TrendBarsDatum[] = [
  { label: "Mon", value: 42 }, { label: "Tue", value: 58 }, { label: "Wed", value: 37 },
  { label: "Thu", value: 71 }, { label: "Fri", value: 66 }, { label: "Sat", value: 90 }, { label: "Sun", value: 54 },
];

/** Migration of gallery DataDisplayFamily.StatV17. Count-up value with hoverable day bars. */
export const TrendBarsCard = React.forwardRef<HTMLDivElement, TrendBarsCardProps>(function TrendBarsCard(
  { className, title = "Active users", value = 8412, trend, trendType = "positive", data = DEFAULT_WEEK, tooltipScale = 14, ariaChartLabel, ...props }, ref
) {
  const reduce = useReducedMotion();
  const [hot, setHot] = React.useState(-1);
  const display = useCountUp(value, 1.4);
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</span>
        {trend && (
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1], delay: reduce ? 0 : 0.6 }}
          >
            <TrendBadge trend={trend} trendType={trendType} className="border-0" />
          </motion.span>
        )}
      </div>
      <strong className="mt-2 block text-3xl font-black tracking-tight tabular-nums text-foreground">{display}</strong>
      <div className="mt-3 flex h-24 items-end gap-1.5" role="img" aria-label={ariaChartLabel ?? `${title} bar chart`}>
        {data.map((d, i) => (
          <div key={d.label} className="relative flex h-full flex-1 flex-col items-center justify-end" onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(-1)}>
            <AnimatePresence>
              {hot === i && (
                <motion.span
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="absolute -top-1 rounded-md border border-border bg-popover px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-popover-foreground shadow-md"
                >
                  {(d.value * tooltipScale).toLocaleString()}
                </motion.span>
              )}
            </AnimatePresence>
            <motion.span
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              style={{ height: `${(d.value / max) * 100}%` }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1], delay: reduce ? 0 : 0.1 + i * 0.05 }}
              className={cn("w-full origin-bottom rounded-t-md transition-colors", hot === i ? "bg-primary" : "bg-muted-foreground/30")}
            />
            <span className="mt-1 text-[9px] font-semibold uppercase text-muted-foreground">{d.label[0]}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
