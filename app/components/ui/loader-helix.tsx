import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface HelixLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg";
  color?: "primary" | "muted";
  dots?: number;
}

const SIZES = {
  sm: { dot: 4, amp: 7, gap: 6 },
  default: { dot: 6, amp: 11, gap: 9 },
  lg: { dot: 8, amp: 15, gap: 12 },
} as const;

// A double helix drawn with two dot strands. Each dot rides a sine path; a
// dot's size and opacity swell as it crosses toward the viewer, which gives
// the 3D twist with no actual 3D.
const HelixLoader = React.forwardRef<HTMLDivElement, HelixLoaderProps>((
  { className, size = "default", color = "primary", dots = 9, ...props },
  ref
) => {
  const s = SIZES[size] || SIZES.default;
  const count = Math.max(5, Math.min(15, dots));
  const period = 1.4;

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={clsx("inline-flex items-center select-none", className)}
      style={{ gap: s.gap, height: s.amp * 2 + s.dot }}
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => {
        const phase = (i / count) * period * 2;
        const front = color === "primary";
        return (
          <span key={i} className="relative" style={{ width: s.dot, height: s.dot }}>
            {/* strand A */}
            <motion.span
              className={clsx("absolute inset-0 rounded-full", front ? "bg-[hsl(var(--primary))]" : "bg-[hsl(var(--muted-foreground))]")}
              animate={{ y: [-s.amp, s.amp], scale: [1, 0.45], opacity: [1, 0.35] }}
              transition={{ duration: period, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: -phase }}
            />
            {/* strand B, half a cycle behind */}
            <motion.span
              className="absolute inset-0 rounded-full bg-[hsl(var(--foreground))]"
              animate={{ y: [s.amp, -s.amp], scale: [0.45, 1], opacity: [0.35, 1] }}
              transition={{ duration: period, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: -phase }}
            />
          </span>
        );
      })}
    </div>
  );
});
HelixLoader.displayName = "HelixLoader";

export { HelixLoader };

export default function HelixLoaderDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <HelixLoader size="sm" dots={7} />
      <HelixLoader />
      <HelixLoader size="lg" dots={11} color="muted" />
    </div>
  );
}
