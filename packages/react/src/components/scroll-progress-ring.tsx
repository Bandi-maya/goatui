"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollProgressRingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Ring diameter in px. */
  size?: number;
  /** Ring stroke width in px. */
  strokeWidth?: number;
  /** Optional scroll container; defaults to page scroll. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Show the percent in the middle. */
  showPercent?: boolean;
}

/** A circular ring that fills with scroll progress. */
const ScrollProgressRing = React.forwardRef<HTMLDivElement, ScrollProgressRingProps>(
  ({ size = 48, strokeWidth = 4, containerRef, showPercent = true, className, ...props }, ref) => {
    const { scrollYProgress } = useScroll(containerRef ? { container: containerRef } : undefined);
    const p = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });
    const [pct, setPct] = React.useState(0);
    React.useEffect(() => p.on("change", (v) => setPct(Math.round(v * 100))), [p]);

    const r = (size - strokeWidth) / 2;
    const c = 2 * Math.PI * r;
    const dashoffset = useTransform(p, (v) => c * (1 - v));

    return (
      <div
        ref={ref}
        className={cn("relative inline-flex items-center justify-center", className)}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label={props["aria-label"] ?? "Scroll progress"}
        {...props}
      >
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={c}
            style={{ strokeDashoffset: dashoffset }}
          />
        </svg>
        {showPercent ? (
          <span className="absolute text-[10px] font-bold tabular-nums text-foreground">{pct}%</span>
        ) : null}
      </div>
    );
  }
);
ScrollProgressRing.displayName = "ScrollProgressRing";

export { ScrollProgressRing };
