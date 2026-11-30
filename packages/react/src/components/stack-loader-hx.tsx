"use client";

import * as React from "react";
import { motion, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface StackLoaderPropsHx extends LoaderBaseProps {
  /** Number of tiles. */
  tiles?: number;
}

/** Tiles dropping into a stack, then resetting. */
export const StackLoaderHx = React.forwardRef<HTMLDivElement, StackLoaderPropsHx>(
  ({ tiles = 3, label = "Loading", className, style, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("relative w-11", className)}
        style={{ height: Math.max(56, tiles * 14 + 14), ...style }}
        {...props}
      >
        {Array.from({ length: tiles }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute left-1 block h-3 w-9 rounded bg-linear-to-r from-primary to-primary/60 shadow-sm shadow-primary/30"
            style={{ bottom: i * 14 }}
            animate={rm ? { y: 0, opacity: 1 } : { y: [-56, 0, 0, 0], opacity: [0, 1, 1, 0], scale: [1, 1, 1, 0.7] }}
            transition={
              rm
                ? undefined
                : { type: "tween", duration: 2.4, times: [0, 0.22, 0.82, 1], ease: ["backOut", "easeInOut", "easeIn"], repeat: Infinity, delay: i * 0.5 }
            }
          />
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
StackLoaderHx.displayName = "StackLoaderHx";
