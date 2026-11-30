"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { motion, useReducedMotion } from "framer-motion";

export interface LevelMeterBarsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Bar levels from 0 to 1. Change them as audio plays. */
  levels: readonly number[];
  /** Hold a slow-falling peak mark above each bar. */
  peakHold?: boolean;
  height?: number;
}

/** Spectrum or level bars driven by a levels array, with optional peak marks that fall slowly. Honors reduced motion. */
const LevelMeterBars = React.forwardRef<HTMLDivElement, LevelMeterBarsProps>(({ levels, peakHold = true, height = 64, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const peaks = React.useRef<number[]>([]);
  peaks.current = levels.map((l, i) => Math.max(l, (peaks.current[i] ?? 0) - 0.03));
  return (
    <div ref={ref} role="img" aria-label={`Level meter, ${levels.length} bands`} className={cn("flex items-end gap-1", className)} style={{ height }} {...props}>
      {levels.map((l, i) => (
        <div key={i} className="relative h-full flex-1">
          <motion.div className="absolute inset-x-0 bottom-0 rounded-sm bg-foreground" initial={false} animate={{ height: `${Math.min(Math.max(l, 0.04), 1) * 100}%` }} transition={{ duration: reduce ? 0 : 0.12, ease: [0.32, 0.72, 0, 1] }} />
          {peakHold && <span aria-hidden className="absolute inset-x-0 h-0.5 bg-muted-foreground" style={{ bottom: `${Math.min(peaks.current[i], 1) * 100}%` }} />}
        </div>))}
    </div>
  );
});
LevelMeterBars.displayName = "LevelMeterBars";

export { LevelMeterBars };
