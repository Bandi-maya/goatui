"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface ProgressRing {
  label: string;
  value: number; // 0-100
  color?: string; // any css color; defaults rotate through theme accents
}

export interface ProgressRingsProps extends React.HTMLAttributes<HTMLDivElement> {
  rings?: ProgressRing[];
  size?: number;
  strokeWidth?: number;
}

const DEFAULT_COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--success, 142 71% 45%))",
  "hsl(var(--warning, 38 92% 50%))",
];

// Concentric activity rings (fitness-app style): up to three nested rings,
// each sweeping to its own value with a stagger, with a legend that reports
// the values. Distinct from ProgressGauge (single semicircle) and
// ProgressCircle (single full ring) - this is the multi-metric layout.
const ProgressRings = React.forwardRef<HTMLDivElement, ProgressRingsProps>(
  ({ className, rings = [], size = 168, strokeWidth = 11, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const shown = rings.slice(0, 3);

    return (
      <div
        ref={ref}
        className={clsx("flex flex-wrap items-center justify-center gap-4 sm:gap-6", className)}
        {...props}
      >
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            {shown.map((ring, i) => {
              const r = (size - strokeWidth) / 2 - i * (strokeWidth + 5);
              const c = 2 * Math.PI * r;
              const color = ring.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length];
              const pct = Math.max(0, Math.min(100, ring.value));
              return (
                <React.Fragment key={ring.label}>
                  <circle
                    cx={size / 2} cy={size / 2} r={r} fill="none"
                    stroke="hsl(var(--muted))" strokeWidth={strokeWidth}
                  />
                  <motion.circle
                    cx={size / 2} cy={size / 2} r={r} fill="none"
                    stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"
                    strokeDasharray={c}
                    initial={reduceMotion ? false : { strokeDashoffset: c }}
                    animate={{ strokeDashoffset: c - (pct / 100) * c }}
                    transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 + i * 0.18 }}
                  />
                </React.Fragment>
              );
            })}
          </svg>
        </div>

        <ul className="flex min-w-28 flex-col gap-2.5">
          {shown.map((ring, i) => (
            <motion.li
              key={ring.label}
              initial={reduceMotion ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT, delay: 0.3 + i * 0.18 }}
              className="flex items-center gap-2"
            >
              <span
                aria-hidden
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: ring.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length] }}
              />
              <span className="flex-1 text-xs font-medium text-muted-foreground">{ring.label}</span>
              <span className="text-xs font-bold tabular-nums text-foreground">{Math.round(ring.value)}%</span>
            </motion.li>
          ))}
        </ul>
      </div>
    );
  }
);
ProgressRings.displayName = "ProgressRings";

export { ProgressRings };

export default function ProgressRingsDemo() {
  const [goal, setGoal] = React.useState(0);
  const presets = [
    [
      { label: "Move", value: 72 },
      { label: "Exercise", value: 45 },
      { label: "Stand", value: 88 },
    ],
    [
      { label: "Move", value: 34 },
      { label: "Exercise", value: 90 },
      { label: "Stand", value: 51 },
    ],
  ];
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <ProgressRings rings={presets[goal]} />
      <button
        onClick={() => setGoal((g) => (g + 1) % presets.length)}
        className="min-h-[44px] rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
      >
        Swap day
      </button>
    </div>
  );
}
