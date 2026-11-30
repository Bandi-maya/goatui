"use client";

import * as React from "react";
import { motion, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface GridWaveLoaderProps extends LoaderBaseProps {
  /** Cell edge length in px. */
  cell?: number;
}

/** Diagonal pulse sweeping a 3 by 3 grid. */
export const GridWaveLoader = React.forwardRef<HTMLDivElement, GridWaveLoaderProps>(
  ({ cell = 10, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("grid gap-1", className)}
        style={{ gridTemplateColumns: `repeat(3, ${cell}px)`, ...style }}
        {...props}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.span
            key={i}
            className="block rounded-[3px] bg-primary"
            style={{ width: cell, height: cell }}
            animate={rm ? { opacity: 0.55, scale: 1 } : { opacity: [0.25, 1], scale: [0.8, 1.12] }}
            transition={rm ? undefined : { ...springBouncy, repeat: Infinity, repeatType: "reverse", delay: ((i % 3) + Math.floor(i / 3)) * 0.14 }}
          />
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
GridWaveLoader.displayName = "GridWaveLoader";
