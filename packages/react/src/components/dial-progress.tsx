"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, useCountUp, type LoaderBaseProps } from "../lib/loader-utils";

export interface DialProgressProps extends LoaderBaseProps {
  /** Value 0 to 100. */
  value: number;
  /** Quick-set buttons. Omit to hide. */
  presets?: number[];
  /** Called when a preset is clicked. */
  onValueChange?: (value: number) => void;
  /** Line under the number. */
  caption?: string;
  /** Number of tick marks. */
  ticks?: number;
}

/** Ring gauge with tick marks, a spring arc and optional quick-set chips. */
export const DialProgress = React.forwardRef<HTMLDivElement, DialProgressProps>(
  ({ value, presets, onValueChange, caption = "of 100", ticks = 40, label = "Progress", className, ...props }, ref) => {
    const rm = useReducedMotion();
    const v = Math.max(0, Math.min(100, value));
    const R = 56;
    const C = 2 * Math.PI * R;
    const shown = useCountUp(v, 0.9);
    return (
      <div ref={ref} className={cn("inline-flex flex-col items-center gap-4", className)} {...props}>
        <div className="relative" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
          <svg viewBox="0 0 140 140" width="168" height="168">
            {Array.from({ length: ticks }).map((_, i) => {
              const a = (i / ticks) * Math.PI * 2 - Math.PI / 2;
              const inner = i % 5 === 0 ? 62 : 66;
              return (
                <line
                  key={i}
                  x1={70 + Math.cos(a) * inner}
                  y1={70 + Math.sin(a) * inner}
                  x2={70 + Math.cos(a) * 69}
                  y2={70 + Math.sin(a) * 69}
                  className={i % 5 === 0 ? "stroke-muted-foreground/40" : "stroke-muted-foreground/20"}
                  strokeWidth="1"
                />
              );
            })}
            <circle cx="70" cy="70" r={R} className="fill-none stroke-muted" strokeWidth="10" />
            <motion.circle
              cx="70"
              cy="70"
              r={R}
              className="fill-none stroke-primary"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              initial={false}
              animate={{ strokeDashoffset: C - (C * v) / 100 }}
              transition={springSnappy}
              transform="rotate(-90 70 70)"
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="text-2xl font-extrabold tabular-nums text-foreground">{shown}</div>
              <div className="text-[11px] text-muted-foreground">{caption}</div>
            </div>
          </div>
        </div>
        {presets && presets.length > 0 && (
          <div className="flex gap-2">
            {presets.map((p) => (
              <motion.button
                key={p}
                type="button"
                className={cn(
                  "h-8 rounded-full border px-3 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  v === p ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"
                )}
                onClick={() => onValueChange?.(p)}
                whileTap={rm ? undefined : { scale: 0.9 }}
              >
                {p}
              </motion.button>
            ))}
          </div>
        )}
      </div>
    );
  }
);
DialProgress.displayName = "DialProgress";
