"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface SonarLoaderProps extends LoaderBaseProps {
  /** Diameter in px. */
  size?: number;
  /** Number of ping rings. */
  rings?: number;
}

/** Radar ping rings around a pulsing core. */
export const SonarLoader = React.forwardRef<HTMLDivElement, SonarLoaderProps>(
  ({ size = 64, rings = 3, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("relative inline-flex items-center justify-center", className)}
        style={{ width: size, height: size, ...style }}
        {...props}
      >
        {Array.from({ length: rings }).map((_, i) => (
          <span
            key={i}
            className="absolute inset-0 rounded-full border-2 border-primary opacity-0 animate-[goat-sonar_2.1s_cubic-bezier(0.2,0.6,0.36,1)_infinite] motion-reduce:scale-75 motion-reduce:animate-none motion-reduce:opacity-30"
            style={{ animationDelay: `${i * 0.7}s` }}
          />
        ))}
        <motion.span
          className="block size-3 rounded-full bg-primary"
          animate={rm ? { scale: 1 } : { scale: [1, 1.25] }}
          transition={rm ? undefined : { ...springBouncy, repeat: Infinity, repeatType: "reverse" }}
        />
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
SonarLoader.displayName = "SonarLoader";
