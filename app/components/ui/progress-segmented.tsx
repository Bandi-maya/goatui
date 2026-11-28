import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SegmentedProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number; // 0-100
  segments?: number;
  size?: "sm" | "default" | "lg";
  showLabel?: boolean;
}

const HEIGHTS = { sm: "h-1.5", default: "h-2.5", lg: "h-4" } as const;

// Discrete steps instead of a continuous bar - reads as "3 of 5 done" at a
// glance. Each segment springs in with a small stagger as it fills.
const SegmentedProgress = React.forwardRef<HTMLDivElement, SegmentedProgressProps>((
  { className, value = 60, segments = 5, size = "default", showLabel = false, ...props },
  ref
) => {
  const count = Math.max(2, Math.min(12, segments));
  const pct = Math.min(100, Math.max(0, value));
  const filled = Math.round((pct / 100) * count);

  return (
    <div ref={ref} className={clsx("w-full", className)} {...props}>
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[hsl(var(--muted-foreground))]">
          <span>
            {filled} of {count}
          </span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="flex w-full gap-1 sm:gap-1.5"
      >
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={clsx("flex-1 overflow-hidden rounded-full bg-[hsl(var(--muted))]", HEIGHTS[size])}
          >
            <motion.div
              className="h-full w-full rounded-full bg-[hsl(var(--primary))]"
              initial={false}
              animate={{ scaleX: i < filled ? 1 : 0, opacity: i < filled ? 1 : 0 }}
              style={{ originX: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30, delay: i * 0.04 }}
            />
          </div>
        ))}
      </div>
    </div>
  );
});
SegmentedProgress.displayName = "SegmentedProgress";

export { SegmentedProgress };

export default function SegmentedProgressDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <SegmentedProgress value={60} segments={5} showLabel />
      <SegmentedProgress value={80} segments={8} size="sm" />
      <SegmentedProgress value={35} segments={4} size="lg" />
    </div>
  );
}
