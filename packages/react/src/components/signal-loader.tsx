"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface SignalLoaderProps extends LoaderBaseProps {
  /** Width in px. Height is 0.75x. */
  size?: number;
}

const ARCS = ["M8 18 C 16 8, 32 8, 40 18", "M14 25 C 19 18, 29 18, 34 25", "M20 31 C 22 28, 26 28, 28 31"];

/** Wifi arcs lighting in sequence. */
export const SignalLoader = React.forwardRef<HTMLDivElement, SignalLoaderProps>(
  ({ size = 48, label = "Loading", className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={cn("relative inline-flex items-center justify-center", className)} {...props}>
      <svg width={size} height={size * 0.75} viewBox="0 0 48 36" fill="none" aria-hidden="true">
        {ARCS.map((d, i) => (
          <path
            key={i}
            d={d}
            className="stroke-primary opacity-15 animate-[goat-arc_1.4s_ease-in-out_infinite] motion-reduce:animate-none motion-reduce:opacity-100"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}
        <circle className="fill-primary" cx="24" cy="33" r="3" />
      </svg>
      <span className="sr-only">{label}</span>
    </div>
  )
);
SignalLoader.displayName = "SignalLoader";
