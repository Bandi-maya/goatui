"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, useCountUp, type LoaderBaseProps } from "../lib/loader-utils";

export interface WaveMeterProps extends LoaderBaseProps {
  /** Fill level 0 to 100. */
  value: number;
  /** Small heading under the vessel. */
  caption?: string;
  /** Line under the percent inside the vessel. */
  unit?: string;
  /** Height of the vessel in px. */
  height?: number;
}

const WAVE_TOP = "M0 6 Q 15 0 30 6 T 60 6 T 90 6 T 120 6 V12 H0 Z";
const WAVE_LOW = "M0 6 Q 15 12 30 6 T 60 6 T 90 6 T 120 6 V12 H0 Z";

/** Vessel filling with a rolling wave, transform-only fill. */
export const WaveMeter = React.forwardRef<HTMLDivElement, WaveMeterProps>(
  ({ value, caption, unit = "level", height = 176, label = "Level", className, ...props }, ref) => {
    const v = Math.max(0, Math.min(100, value));
    const shown = useCountUp(v, 0.9);
    return (
      <div ref={ref} className={cn("grid w-full max-w-60 gap-2", className)} {...props}>
        <div
          className="relative w-full overflow-hidden rounded-xl border border-border bg-card"
          style={{ height }}
          role="progressbar"
          aria-valuenow={v}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
        >
          <motion.div
            className="absolute inset-0 bg-primary/85"
            initial={false}
            animate={{ y: `${100 - v}%` }}
            transition={springSoft}
          >
            <svg className="absolute -top-2.5 left-0 h-3 w-[200%] fill-primary/85 animate-[goat-wave_2.4s_linear_infinite] motion-reduce:animate-none" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
              <path d={WAVE_TOP} />
            </svg>
            <svg className="absolute -top-2 left-0 h-3 w-[200%] fill-primary/40 animate-[goat-wave_3.6s_linear_infinite_reverse] motion-reduce:animate-none" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
              <path d={WAVE_LOW} />
            </svg>
          </motion.div>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div className="rounded-full bg-foreground/15 px-4 py-1.5 backdrop-blur-[2px]">
              <div className="text-2xl font-extrabold tabular-nums text-primary-foreground">{shown}%</div>
              <div className="text-[11px] text-primary-foreground">{unit}</div>
            </div>
          </div>
        </div>
        {caption && <span className="text-xs text-muted-foreground">{caption}</span>}
      </div>
    );
  }
);
WaveMeter.displayName = "WaveMeter";
