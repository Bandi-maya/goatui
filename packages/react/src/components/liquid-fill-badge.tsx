"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface LiquidFillBadgeProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange"> {
  /** Fill level, 0 to 100. */
  value: number;
  /** Called with the next level on click or arrow keys. */
  onValueChange?: (next: number) => void;
  /** Step for keys and clicks. */
  step?: number;
  /** Accessible name. */
  label?: string;
  /** Diameter in px. */
  size?: number;
}

const WAVE = "M0 6 Q 15 0 30 6 T 60 6 T 90 6 T 120 6 V12 H0 Z";

/** Round gauge badge that fills with liquid. Keyboard adjustable. */
export const LiquidFillBadge = React.forwardRef<HTMLDivElement, LiquidFillBadgeProps>(
  ({ value, onValueChange, step = 8, label = "Level", size = 72, className, style, ...props }, ref) => {
    const v = Math.max(0, Math.min(100, Math.round(value)));
    const set = (n: number) => onValueChange?.(Math.max(0, Math.min(100, n)));
    return (
      <div
        ref={ref}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={v}
        aria-valuetext={`${v} percent`}
        className={cn("relative overflow-hidden rounded-full border-2 border-primary bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
        style={{ width: size, height: size, ...style }}
        onClick={() => set(v >= 100 ? 0 : v + step)}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); set(v + step); }
          else if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); set(v - step); }
          else if (e.key === "Home") { e.preventDefault(); set(0); }
          else if (e.key === "End") { e.preventDefault(); set(100); }
        }}
        {...props}
      >
        <motion.div className="absolute inset-0 bg-primary/85" initial={false} animate={{ y: `${100 - v}%` }} transition={springSoft}>
          <svg className="absolute -top-2.5 left-0 h-3 w-[200%] fill-primary/85 animate-[goat-wave_2.4s_linear_infinite] motion-reduce:animate-none" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
            <path d={WAVE} />
          </svg>
          <svg className="absolute -top-2 left-0 h-3 w-[200%] fill-primary/40 animate-[goat-wave_3.6s_linear_infinite_reverse] motion-reduce:animate-none" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
            <path d={WAVE} />
          </svg>
        </motion.div>
        <span className="absolute inset-0 grid place-items-center">
          <span className="text-lg font-bold tabular-nums text-foreground [text-shadow:0_0_6px_hsl(var(--goat-background)/0.8)]">
            {v}
            <small className="ml-0.5 text-[10px] font-semibold">%</small>
          </span>
        </span>
      </div>
    );
  }
);
LiquidFillBadge.displayName = "LiquidFillBadge";
