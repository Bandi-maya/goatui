"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { shimmer, type LoaderBaseProps } from "../lib/loader-utils";

export interface SkeletonChartPropsHx extends LoaderBaseProps {
  /** Number of bars. */
  bars?: number;
}

const HEIGHTS = [38, 62, 48, 80, 56, 92, 70];

/** Rising bars placeholder. */
export const SkeletonChartHx = React.forwardRef<HTMLDivElement, SkeletonChartPropsHx>(
  ({ bars = 7, label = "Loading chart", className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={cn("w-full max-w-66", className)} {...props}>
      <div className="flex h-24 items-end gap-2 px-1">
        {Array.from({ length: bars }).map((_, i) => (
          <span
            key={i}
            className="block flex-1 origin-bottom rounded-t-md bg-linear-to-b from-primary/85 to-primary/35 animate-[goat-grow_1.8s_cubic-bezier(0.34,1.4,0.64,1)_infinite_alternate] motion-reduce:animate-none"
            style={{ height: `${HEIGHTS[i % HEIGHTS.length]}%`, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
      <div className="mt-1 h-0.5 rounded-full bg-border" />
      <span className="sr-only">{label}</span>
    </div>
  )
);
SkeletonChartHx.displayName = "SkeletonChartHx";
