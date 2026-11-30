"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { shimmer, type LoaderBaseProps } from "../lib/loader-utils";

export interface SkeletonDashboardPropsHx extends LoaderBaseProps {
  /** Number of KPI tiles. */
  kpis?: number;
}

const SPARK = [52, 70, 44, 84, 60, 92, 68, 76];

/** KPI tiles plus a sparkline placeholder. */
export const SkeletonDashboardHx = React.forwardRef<HTMLDivElement, SkeletonDashboardPropsHx>(
  ({ kpis = 3, label = "Loading dashboard", className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={cn("grid w-full max-w-66 gap-3", className)} {...props}>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${kpis}, minmax(0, 1fr))` }}>
        {Array.from({ length: kpis }).map((_, i) => (
          <div key={i} className="grid gap-1.5 rounded-lg border border-border p-2">
            <div className={cn(shimmer, "h-2 w-[50%]")} />
            <div className={cn(shimmer, "h-3 w-[70%]")} />
          </div>
        ))}
      </div>
      <div className="flex h-14 items-end gap-1.5 rounded-lg border border-border p-2">
        {SPARK.map((h, i) => (
          <span
            key={i}
            className="block flex-1 origin-bottom rounded-t-sm bg-linear-to-b from-primary/85 to-primary/35 animate-[goat-grow_1.8s_cubic-bezier(0.34,1.4,0.64,1)_infinite_alternate] motion-reduce:animate-none"
            style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
);
SkeletonDashboardHx.displayName = "SkeletonDashboardHx";
