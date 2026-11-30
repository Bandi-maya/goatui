"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface EqualizerLoaderPropsHx extends LoaderBaseProps {
  /** Number of bars. */
  bars?: number;
  /** Height in px. */
  height?: number;
}

const HEIGHTS = [0.35, 0.85, 0.55, 1, 0.5];

/** Staggered elastic bars. */
export const EqualizerLoaderHx = React.forwardRef<HTMLDivElement, EqualizerLoaderPropsHx>(
  ({ bars = 5, height = 40, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("inline-flex items-end gap-1", className)}
        style={{ height, ...style }}
        {...props}
      >
        {Array.from({ length: bars }).map((_, i) => (
          <motion.span
            key={i}
            className="block h-full w-1.5 origin-bottom rounded-full bg-linear-to-b from-primary to-primary/60"
            animate={rm ? { scaleY: 0.6 } : { scaleY: [HEIGHTS[i % HEIGHTS.length], HEIGHTS[(i + 2) % HEIGHTS.length]] }}
            transition={rm ? undefined : { ...springBouncy, repeat: Infinity, repeatType: "reverse", delay: i * 0.12 }}
          />
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
EqualizerLoaderHx.displayName = "EqualizerLoaderHx";
