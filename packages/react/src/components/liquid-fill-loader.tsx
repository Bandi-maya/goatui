"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface LiquidFillLoaderProps extends LoaderBaseProps {
  /** Diameter in px. */
  size?: number;
}

const WAVE = "M0 6 Q 15 0 30 6 T 60 6 T 90 6 T 120 6 V12 H0 Z";

/** Round jar filling with a sloshing wave. */
export const LiquidFillLoader = React.forwardRef<HTMLDivElement, LiquidFillLoaderProps>(
  ({ size = 56, label = "Loading", className, style, ...props }, ref) => (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      className={cn("relative overflow-hidden rounded-full border-2 border-primary bg-card", className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      <div className="absolute inset-0 bg-primary/85 animate-[goat-fill_4s_ease-in-out_infinite_alternate] motion-reduce:animate-none motion-reduce:[transform:translateY(45%)]" style={{ transform: "translateY(45%)" }}>
        <svg className="absolute -top-2.5 left-0 h-3 w-[200%] fill-primary/85 animate-[goat-wave_2.4s_linear_infinite] motion-reduce:animate-none" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
          <path d={WAVE} />
        </svg>
        <svg className="absolute -top-2 left-0 h-3 w-[200%] fill-primary/40 animate-[goat-wave_3.6s_linear_infinite_reverse] motion-reduce:animate-none" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
          <path d={WAVE} />
        </svg>
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
);
LiquidFillLoader.displayName = "LiquidFillLoader";
