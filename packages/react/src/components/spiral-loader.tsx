"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface SpiralLoaderProps extends LoaderBaseProps {
  /** Diameter in px. */
  size?: number;
  /** Number of dots on the ring. */
  dots?: number;
}

/** Pulse travelling around a ring of dots. */
export const SpiralLoader = React.forwardRef<HTMLDivElement, SpiralLoaderProps>(
  ({ size = 56, dots = 8, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    const r = size / 2 - 6;
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("relative inline-block", className)}
        style={{ width: size, height: size, ...style }}
        {...props}
      >
        {Array.from({ length: dots }).map((_, i) => {
          const angle = (i / dots) * Math.PI * 2 - Math.PI / 2;
          return (
            <motion.span
              key={i}
              className="absolute block size-2 rounded-full bg-primary"
              style={{ left: size / 2 + Math.cos(angle) * r - 4, top: size / 2 + Math.sin(angle) * r - 4 }}
              animate={rm ? { scale: 1, opacity: 0.7 } : { scale: [0.55, 1.35], opacity: [0.3, 1] }}
              transition={rm ? undefined : { ...springBouncy, repeat: Infinity, repeatType: "reverse", delay: (i * 1.3) / dots }}
            />
          );
        })}
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
SpiralLoader.displayName = "SpiralLoader";
