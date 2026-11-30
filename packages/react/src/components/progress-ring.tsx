"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ProgressRingProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  /** Outer size in px. Default 88. */
  size?: number;
  /** Ring thickness in px. Default 7. */
  strokeWidth?: number;
  /** Center content. Defaults to "value/max". */
  children?: React.ReactNode;
}

/** Circular progress that animates as value changes. */
const ProgressRing = React.forwardRef<HTMLDivElement, ProgressRingProps>(
  ({ value, max = 100, size = 88, strokeWidth = 7, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    const r = (size - strokeWidth) / 2;
    const c = 2 * Math.PI * r;
    const frac = Math.min(1, Math.max(0, value / Math.max(1, max)));
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className={cn("relative grid shrink-0 place-items-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={strokeWidth} className="stroke-border" />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="stroke-primary"
            strokeDasharray={c}
            initial={false}
            animate={{ strokeDashoffset: c * (1 - frac) }}
            transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          />
        </svg>
        <span className="absolute text-lg font-semibold tabular-nums text-foreground">{children ?? `${value}/${max}`}</span>
      </div>
    );
  }
);
ProgressRing.displayName = "ProgressRing";

export { ProgressRing };
