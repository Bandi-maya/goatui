"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface OrbitLoaderProps extends LoaderBaseProps {
  /** Diameter in px. */
  size?: number;
  /** Number of satellites. */
  dots?: number;
}

/** Satellites on a spring-pulsed orbit. */
export const OrbitLoader = React.forwardRef<HTMLDivElement, OrbitLoaderProps>(
  ({ size = 64, dots = 3, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("relative inline-block", className)}
        style={{ width: size, height: size, ...style }}
        {...props}
      >
        <span className="absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5 size-3 rounded-full bg-primary ring-4 ring-primary/15" />
        {Array.from({ length: dots }).map((_, i) => (
          <span
            key={i}
            className="absolute inset-0 animate-[goat-spin_2.8s_linear_infinite] motion-reduce:animate-none"
            style={{ animationDelay: `${(-i * 2.8) / dots}s` }}
          >
            <motion.span
              className="absolute left-1/2 top-0 -ml-1 block size-2 rounded-full bg-foreground"
              animate={rm ? { scale: 1 } : { scale: [1, 1.45] }}
              transition={rm ? undefined : { ...springBouncy, repeat: Infinity, repeatType: "reverse", delay: i * 0.45 }}
            />
          </span>
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
OrbitLoader.displayName = "OrbitLoader";
