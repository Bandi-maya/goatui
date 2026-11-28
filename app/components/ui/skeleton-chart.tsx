import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SkeletonChartProps extends React.HTMLAttributes<HTMLDivElement> {
  bars?: number;
  shimmer?: boolean;
}

// Dashboard chart placeholder: a row of uneven bars rising from a shared
// baseline, so the loading state already reads as "a bar chart goes here".
// Heights are pre-set (not random) to avoid layout shift between renders.
const HEIGHTS = [45, 70, 55, 85, 40, 65, 78, 52, 90, 60, 48, 72];

const SkeletonChart = React.forwardRef<HTMLDivElement, SkeletonChartProps>((
  { className, bars = 7, shimmer = true, ...props },
  ref
) => {
  const n = Math.max(3, Math.min(12, bars));
  return (
    <div
      ref={ref}
      aria-hidden
      className={clsx(
        "w-full overflow-hidden rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3 sm:p-4",
        className
      )}
      {...props}
    >
      <div className="mb-3 h-3.5 w-24 rounded-md bg-[hsl(var(--muted))] sm:mb-4" />
      <div className="flex h-28 items-end gap-2 sm:h-32 sm:gap-2.5">
        {Array.from({ length: n }).map((_, i) => (
          <div
            key={i}
            className="relative min-w-0 flex-1 overflow-hidden rounded-t-md bg-[hsl(var(--muted))]"
            style={{ height: `${HEIGHTS[i % HEIGHTS.length]}%` }}
          >
            {shimmer && (
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[hsl(var(--foreground))/0.06] to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: i * 0.08 }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 border-t border-[hsl(var(--border))] pt-2 sm:mt-2.5 sm:pt-2.5">
        <div className="flex justify-between">
          {Array.from({ length: Math.min(n, 6) }).map((_, i) => (
            <div key={i} className="h-2 w-6 rounded-sm bg-[hsl(var(--muted))]" />
          ))}
        </div>
      </div>
    </div>
  );
});
SkeletonChart.displayName = "SkeletonChart";

export { SkeletonChart };

export default function SkeletonChartDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <SkeletonChart bars={7} />
      <SkeletonChart bars={5} shimmer={false} />
    </div>
  );
}
