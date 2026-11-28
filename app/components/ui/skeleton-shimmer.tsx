import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SkeletonShimmerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "rect" | "text" | "circle";
  lines?: number; // text variant only
  shimmer?: boolean;
}

// A single highlight band sweeps across the block. The band is the
// foreground colour at very low opacity, so it adapts to light and dark
// themes with no hard-coded values. One sweep per 1.8s: fast enough to read
// as "loading", slow enough to stay calm (NN/g skeleton guidance).
function ShimmerBand() {
  return (
    <motion.span
      aria-hidden
      className="absolute inset-y-0 w-1/2 -skew-x-12"
      style={{
        background:
          "linear-gradient(90deg, transparent, hsl(var(--foreground) / 0.08), transparent)",
      }}
      animate={{ left: ["-50%", "100%"] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

const SkeletonShimmer = React.forwardRef<HTMLDivElement, SkeletonShimmerProps>((
  { className, variant = "rect", lines = 3, shimmer = true, style, ...props },
  ref
) => {
  if (variant === "text") {
    // Natural line lengths: last line shorter, like a real paragraph.
    const widths = Array.from({ length: Math.max(1, lines) }).map((_, i) =>
      i === lines - 1 ? "62%" : i % 3 === 1 ? "92%" : "100%"
    );
    return (
      <div ref={ref} className={clsx("flex w-full flex-col gap-2", className)} {...props}>
        {widths.map((w, i) => (
          <div
            key={i}
            className="relative h-3 overflow-hidden rounded-md bg-[hsl(var(--muted))]"
            style={{ width: w }}
          >
            {shimmer && <ShimmerBand />}
          </div>
        ))}
      </div>
    );
  }

  if (variant === "circle") {
    return (
      <div
        ref={ref}
        className={clsx("relative h-10 w-10 overflow-hidden rounded-full bg-[hsl(var(--muted))]", className)}
        style={style}
        {...props}
      >
        {shimmer && <ShimmerBand />}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={clsx("relative h-24 w-full overflow-hidden rounded-xl bg-[hsl(var(--muted))]", className)}
      style={style}
      {...props}
    >
      {shimmer && <ShimmerBand />}
    </div>
  );
});
SkeletonShimmer.displayName = "SkeletonShimmer";

export { SkeletonShimmer };

export default function SkeletonShimmerDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex items-center gap-3">
        <SkeletonShimmer variant="circle" />
        <div className="flex-1">
          <SkeletonShimmer variant="text" lines={2} />
        </div>
      </div>
      <SkeletonShimmer variant="rect" />
    </div>
  );
}
