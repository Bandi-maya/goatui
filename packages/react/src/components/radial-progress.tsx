"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, useCountUp, type LoaderBaseProps } from "../lib/loader-utils";

export interface RadialProgressProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Value from 0 to 100. */
  value: number;
  /** Accessible name. */
  label: string;
  /** Show tick marks at 0, 25, 50, 75 and 100. */
  ticks?: boolean;
  /** Width in px. */
  size?: number;
}

const R = 52;
const START = -120;
const SPAN = 240;

function point(a: number, r: number) {
  const rad = ((a - 90) * Math.PI) / 180;
  return { x: 70 + r * Math.cos(rad), y: 66 + r * Math.sin(rad) };
}

function arc(a0: number, a1: number) {
  const s = point(a0, R);
  const e = point(a1, R);
  return `M ${s.x} ${s.y} A ${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${e.x} ${e.y}`;
}

/** 240 degree arc progress with ticks and a counting number. */
export const RadialProgress = React.forwardRef<HTMLDivElement, RadialProgressProps>(
  ({ value, label, ticks = true, size = 180, className, style, ...props }, ref) => {
    const v = Math.max(0, Math.min(100, value));
    const shown = useCountUp(v);
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v)}
        className={cn("relative", className)}
        style={{ width: size, height: (size * 120) / 140, ...style }}
        {...props}
      >
        <svg viewBox="0 0 140 120" className="size-full" aria-hidden="true">
          <path d={arc(START, START + SPAN)} fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-muted" />
          <motion.path d={arc(START, START + SPAN)} fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-primary" initial={false} animate={{ pathLength: v / 100 }} transition={springSoft} />
          {ticks &&
            [0, 25, 50, 75, 100].map((t) => {
              const a = START + (SPAN * t) / 100;
              const p1 = point(a, R + 10);
              const p2 = point(a, R + 14);
              return <line key={t} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} strokeWidth="1.5" strokeLinecap="round" className="stroke-border" />;
            })}
        </svg>
        <div className="absolute inset-0 grid place-items-center pt-2">
          <span className="text-3xl font-bold tabular-nums text-foreground">
            {shown}
            <small className="text-base font-semibold text-muted-foreground">%</small>
          </span>
        </div>
      </div>
    );
  }
);
RadialProgress.displayName = "RadialProgress";
