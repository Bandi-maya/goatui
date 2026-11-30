"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";

export interface HeartbeatLoaderProps extends LoaderBaseProps {
  /** Beats per minute shown next to the trace. */
  bpm?: number;
}

/** ECG trace with a live bpm readout. */
export const HeartbeatLoader = React.forwardRef<HTMLDivElement, HeartbeatLoaderProps>(
  ({ bpm = 72, label = "Loading", className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div ref={ref} role="status" aria-label={label} className={cn("inline-flex items-center gap-3", className)} {...props}>
        <svg width="96" height="32" viewBox="0 0 96 32" fill="none" aria-hidden="true">
          <path
            d="M0 16 H22 L28 16 L32 6 L38 26 L43 10 L47 16 H62 L67 13 L72 19 L77 16 H96"
            className="stroke-destructive [stroke-dasharray:60_140] animate-[goat-dash-ecg_1.6s_linear_infinite] motion-reduce:animate-none motion-reduce:[stroke-dasharray:none]"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="inline-flex items-baseline gap-1 text-foreground">
          <motion.span
            className="inline-block self-center text-sm text-destructive"
            aria-hidden="true"
            animate={rm ? { scale: 1 } : { scale: [1, 1.35] }}
            transition={rm ? undefined : { ...springBouncy, duration: 0.55, repeat: Infinity, repeatType: "reverse" }}
          >
            ♥
          </motion.span>
          <span className="text-lg font-bold tabular-nums">{bpm}</span>
          <span className="text-[11px] text-muted-foreground">bpm</span>
        </span>
        <span className="sr-only">{label}</span>
      </div>
    );
  }
);
HeartbeatLoader.displayName = "HeartbeatLoader";
