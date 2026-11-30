"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface InfinityLoaderProps extends LoaderBaseProps {
  /** Width in px. Height is half. */
  width?: number;
}

/** Stroke-drawn infinity loop. */
export const InfinityLoader = React.forwardRef<HTMLDivElement, InfinityLoaderProps>(
  ({ width = 72, label = "Loading", className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={cn("relative inline-flex items-center justify-center", className)} {...props}>
      <svg width={width} height={width / 2} viewBox="0 0 72 36" fill="none" aria-hidden="true">
        <path
          d="M18 18 C 18 8, 30 8, 36 18 C 42 28, 54 28, 54 18 C 54 8, 42 8, 36 18 C 30 28, 18 28, 18 18 Z"
          className="stroke-primary [stroke-dasharray:40_130] animate-[goat-dash_2.2s_linear_infinite] motion-reduce:animate-none motion-reduce:[stroke-dasharray:none]"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </div>
  )
);
InfinityLoader.displayName = "InfinityLoader";
