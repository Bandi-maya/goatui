"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SkeletonWaveProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Block or a stack of text lines. */
  variant?: "block" | "lines";
  /** Lines rendered for the lines variant. */
  lines?: number;
  /** Seconds per wave pass. */
  duration?: number;
}

/** Skeleton placeholder with a sheen wave passing over it. */
const SkeletonWave = React.forwardRef<HTMLDivElement, SkeletonWaveProps>(
  ({ variant = "block", lines = 3, duration = 1.6, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const bar = (extra: string, key?: number) => (
      <div key={key} className={cn("relative overflow-hidden rounded-md bg-muted", extra)}>
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-0 w-1/2 bg-card/70"
          animate={reduce ? {} : { x: ["-120%", "260%"] }}
          transition={reduce ? undefined : { duration, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    );
    return (
      <div
        ref={ref}
        role="status"
        aria-label="Loading"
        className={cn("w-full", className)}
        {...props}
      >
        {variant === "block"
          ? bar("h-24 w-full")
          : Array.from({ length: lines }, (_, i) =>
              bar(cn("h-3.5", i > 0 && "mt-2.5", i === lines - 1 ? "w-2/3" : "w-full"), i)
            )}
      </div>
    );
  }
);
SkeletonWave.displayName = "SkeletonWave";

export { SkeletonWave };
