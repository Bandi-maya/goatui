"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface ConveyorLoaderProps extends LoaderBaseProps {
  /** Belt width in px. */
  width?: number;
}

const BOXES = ["bg-primary", "bg-primary/60", "bg-success"];

/** Parcels riding an animated belt. */
export const ConveyorLoader = React.forwardRef<HTMLDivElement, ConveyorLoaderProps>(
  ({ width = 160, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div ref={ref} role="status" aria-label={label} className={cn("relative pt-1", className)} style={{ width, ...style }} {...props}>
        <div className="relative h-6 overflow-hidden">
          {BOXES.map((tone, i) => (
            <motion.span
              key={i}
              className={cn("absolute bottom-0.5 left-0 block size-5 rounded", tone)}
              animate={rm ? { x: i * 48, opacity: 1 } : { x: [width, -28], opacity: [0, 1, 1, 0] }}
              transition={rm ? undefined : { duration: 3, times: [0, 0.08, 0.92, 1], repeat: Infinity, delay: i, ease: "linear" }}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="h-1 rounded-sm bg-size-[16px_4px] bg-[repeating-linear-gradient(90deg,var(--color-muted-foreground)_0_8px,var(--color-muted)_8px_16px)] animate-[goat-belt_0.6s_linear_infinite] motion-reduce:animate-none"
        />
        <div aria-hidden="true" className="-mt-px flex justify-between px-2">
          <span className="block size-2 rounded-full border-2 border-muted-foreground" />
          <span className="block size-2 rounded-full border-2 border-muted-foreground" />
        </div>
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
ConveyorLoader.displayName = "ConveyorLoader";
