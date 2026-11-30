"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { EASE_OUT } from "../lib/date-shared";
import { useCountUp } from "../lib/stat-shared";

export interface ComparisonRange {
  now: number;
  then: number;
}

export interface ComparisonBarsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  title?: string;
  ranges?: Record<string, ComparisonRange>;
  value?: string;
  defaultValue?: string;
  onChange?: (range: string) => void;
  maxScale?: number;
  nowLabel?: string;
  thenLabel?: string;
}

const DEFAULT_RANGES: Record<string, ComparisonRange> = {
  "7d": { now: 42, then: 35 },
  "30d": { now: 68, then: 71 },
  "90d": { now: 54, then: 40 },
};

/** Migration of gallery DataDisplayFamily.StatV20. This-period vs previous-period paired bars with range tabs. */
export const ComparisonBarsCard = React.forwardRef<HTMLDivElement, ComparisonBarsCardProps>(function ComparisonBarsCard(
  { className, title = "Focus time", ranges = DEFAULT_RANGES, value, defaultValue, onChange, maxScale = 90, nowLabel = "This period", thenLabel = "Previous", ...props }, ref
) {
  const reduce = useReducedMotion();
  const keys = Object.keys(ranges);
  const [inner, setInner] = React.useState(defaultValue ?? keys[0]);
  const range = value ?? inner;
  const data = ranges[range] ?? ranges[keys[0]];
  const nowV = useCountUp(data.now, 0.8);
  const thenV = useCountUp(data.then, 0.8);

  const pick = (k: string) => {
    if (value === undefined) setInner(k);
    onChange?.(k);
  };

  const bar = (v: number, display: string, label: string, primary: boolean) => (
    <div className="flex flex-1 flex-col items-center gap-1">
      <div className="flex h-28 w-full items-end justify-center">
        <motion.span
          initial={false}
          animate={{ height: `${(v / maxScale) * 100}%` }}
          transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT }}
          className={cn("w-full max-w-14 rounded-t-md", primary ? "bg-primary" : "bg-muted-foreground/30")}
        />
      </div>
      <strong className="text-xl font-black tabular-nums text-foreground">{display}</strong>
      <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
    </div>
  );

  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-serif text-lg leading-none tracking-tight text-foreground">{title}</h3>
        <div role="tablist" aria-label="Range" className="flex gap-1">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={range === k}
              onClick={() => pick(k)}
              className={cn(
                "rounded-full border px-2 py-0.5 text-[10px] font-semibold tabular-nums transition-colors",
                FOCUS_RING,
                range === k ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted"
              )}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-4">
        {bar(data.now, nowV, nowLabel, true)}
        {bar(data.then, thenV, thenLabel, false)}
      </div>
    </div>
  );
});
