"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface MilestoneRingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Fill, 0 to 100. */
  progress: number;
  /** Milestone marks, 0 to 100; each pops when passed. */
  milestones?: number[];
  /** Ring diameter in px. */
  size?: number;
}

/** A progress ring whose milestone marks pop as the fill passes them. */
const MilestoneRing = React.forwardRef<HTMLDivElement, MilestoneRingProps>(
  ({ progress, milestones = [25, 50, 75], size = 96, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const clamped = Math.max(0, Math.min(100, progress));
    const R = 40;
    const CIRC = 2 * Math.PI * R;
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn("relative inline-grid place-items-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
          <circle cx="48" cy="48" r={R} fill="none" stroke="hsl(var(--border))" strokeWidth="7" />
          <circle
            cx="48" cy="48" r={R} fill="none"
            stroke="hsl(var(--primary))" strokeWidth="7" strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - clamped / 100)}
            transform="rotate(-90 48 48)"
            style={{ transition: reduce ? undefined : "stroke-dashoffset 0.3s ease-out" }}
          />
        </svg>
        {milestones.map((m) => {
          const angle = (m / 100) * Math.PI * 2 - Math.PI / 2;
          const passed = clamped >= m;
          const r = 40;
          return (
            <motion.span
              key={m}
              aria-hidden="true"
              className={cn("absolute h-2.5 w-2.5 rounded-full", passed ? "bg-primary" : "bg-muted-foreground/40")}
              style={{
                left: `calc(50% + ${(Math.cos(angle) * r * size) / 96}px)`,
                top: `calc(50% + ${(Math.sin(angle) * r * size) / 96}px)`,
                translateX: "-50%",
                translateY: "-50%",
              }}
              animate={passed && !reduce ? { scale: [1, 1.8, 1] } : { scale: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          );
        })}
        <span className="absolute text-sm font-bold tabular-nums">{Math.round(clamped)}%</span>
      </div>
    );
  }
);
MilestoneRing.displayName = "MilestoneRing";

export { MilestoneRing };
