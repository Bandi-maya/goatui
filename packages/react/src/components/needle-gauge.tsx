"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, useCountUp, type LoaderBaseProps } from "../lib/loader-utils";

export interface NeedleGaugeProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Value from 0 to 100. */
  value: number;
  /** Accessible name. */
  label: string;
  /** Text after the number, e.g. "/ 100". */
  suffix?: string;
  /** Width in px. */
  size?: number;
}

function p(a: number, r: number) {
  const rad = ((a - 90) * Math.PI) / 180;
  return { x: 70 + r * Math.cos(rad), y: 78 + r * Math.sin(rad) };
}
function zone(a0: number, a1: number) {
  const s = p(a0, 52);
  const e = p(a1, 52);
  return `M ${s.x} ${s.y} A 52 52 0 0 1 ${e.x} ${e.y}`;
}

/** Semicircle gauge with red, amber and green zones and a springing needle. */
export const NeedleGauge = React.forwardRef<HTMLDivElement, NeedleGaugeProps>(
  ({ value, label, suffix = "/ 100", size = 180, className, style, ...props }, ref) => {
    const v = Math.max(0, Math.min(100, value));
    const shown = useCountUp(v);
    return (
      <div
        ref={ref}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v)}
        className={cn("relative", className)}
        style={{ width: size, ...style }}
        {...props}
      >
        <svg viewBox="0 0 140 88" className="w-full" aria-hidden="true">
          <path d={zone(-90, -30)} fill="none" strokeWidth="10" className="stroke-destructive" />
          <path d={zone(-30, 30)} fill="none" strokeWidth="10" className="stroke-warning" />
          <path d={zone(30, 90)} fill="none" strokeWidth="10" className="stroke-success" />
          <motion.g style={{ transformOrigin: "70px 78px" }} initial={false} animate={{ rotate: -90 + v * 1.8 }} transition={springSoft}>
            <line x1="70" y1="78" x2="70" y2="40" strokeWidth="3" strokeLinecap="round" className="stroke-foreground" />
          </motion.g>
          <circle cx="70" cy="78" r="5" className="fill-foreground" />
        </svg>
        <div className="mt-1 text-center tabular-nums">
          <span className="text-2xl font-bold text-foreground">{shown}</span>
          <span className="ml-1 text-xs text-muted-foreground">{suffix}</span>
        </div>
      </div>
    );
  }
);
NeedleGauge.displayName = "NeedleGauge";
