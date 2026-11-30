"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface HourglassLoaderProps extends LoaderBaseProps {
  /** Width in px. Height is 1.2x. */
  size?: number;
}

/** Flipping hourglass with draining sand. */
export const HourglassLoader = React.forwardRef<HTMLDivElement, HourglassLoaderProps>(
  ({ size = 40, label = "Loading", className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={cn("inline-block", className)} {...props}>
      <div
        className="block animate-[goat-flip_2.4s_cubic-bezier(0.65,0,0.35,1)_infinite] motion-reduce:animate-none"
        style={{ width: size, height: size * 1.2 }}
      >
        <svg viewBox="0 0 40 48" width={size} height={size * 1.2} aria-hidden="true">
          <path className="fill-primary/10 stroke-foreground" strokeWidth="2" d="M8 4 H32 V10 C32 18 24 20 20 24 C16 20 8 18 8 10 Z" />
          <path className="fill-primary/10 stroke-foreground" strokeWidth="2" d="M8 44 H32 V38 C32 30 24 28 20 24 C16 28 8 30 8 38 Z" />
          <path
            className="fill-primary [transform-origin:20px_20px] animate-[goat-sand-top_2.4s_linear_infinite] motion-reduce:animate-none motion-reduce:[transform:scaleY(0.2)]"
            d="M12 8 H28 V10 C28 15 23 17 20 20 C17 17 12 15 12 10 Z"
          />
          <path
            className="fill-primary [transform-origin:20px_40px] animate-[goat-sand-bottom_2.4s_linear_infinite] motion-reduce:animate-none motion-reduce:[transform:scaleY(0.8)]"
            d="M12 40 H28 V38 C28 33 23 31 20 28 C17 31 12 33 12 38 Z"
          />
          <line
            className="stroke-primary [stroke-dasharray:3_2] animate-[goat-stream_0.5s_linear_infinite] motion-reduce:hidden"
            strokeWidth="2"
            x1="20"
            y1="22"
            x2="20"
            y2="30"
          />
        </svg>
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
);
HourglassLoader.displayName = "HourglassLoader";
