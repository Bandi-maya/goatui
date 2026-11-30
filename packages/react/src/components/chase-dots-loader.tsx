"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface ChaseDotsLoaderProps extends LoaderBaseProps {
  /** Travel distance in px. */
  distance?: number;
}

const TONES = ["bg-primary", "bg-primary/70", "bg-primary/40"];

/** Three dots elastic-chasing along a track. */
export const ChaseDotsLoader = React.forwardRef<HTMLDivElement, ChaseDotsLoaderProps>(
  ({ distance = 56, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("relative h-3", className)}
        style={{ width: distance + 12, ...style }}
        {...props}
      >
        {TONES.map((tone, i) => (
          <motion.span
            key={i}
            className={cn("absolute left-0 top-0.5 block size-2 rounded-full", tone)}
            animate={rm ? { x: distance / 2 } : { x: [0, distance] }}
            transition={
              rm
                ? undefined
                : { ...springBouncy, stiffness: 240, damping: 16, duration: 1.4, repeat: Infinity, repeatType: "reverse", delay: i * 0.16 }
            }
          />
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
ChaseDotsLoader.displayName = "ChaseDotsLoader";
