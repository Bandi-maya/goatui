import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface CradleLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg";
  color?: "primary" | "muted" | "foreground";
}

const SIZES = {
  sm: { ball: 6, string: 14, gap: 1 },
  default: { ball: 10, string: 22, gap: 1.5 },
  lg: { ball: 14, string: 30, gap: 2 },
} as const;

const COLORS = {
  primary: "bg-[hsl(var(--primary))]",
  muted: "bg-[hsl(var(--muted-foreground))]",
  foreground: "bg-[hsl(var(--foreground))]",
} as const;

// Newton's cradle. The outer balls swing on their strings and the middle
// three barely shiver on each impact - momentum through the line, the way
// the real desk toy moves. Swing eases like a pendulum (slow at the top).
const CradleLoader = React.forwardRef<HTMLDivElement, CradleLoaderProps>((
  { className, size = "default", color = "primary", ...props },
  ref
) => {
  const s = SIZES[size] || SIZES.default;
  const c = COLORS[color] || COLORS.primary;
  const period = 1.1;

  const Ball = ({ swing }: { swing: "left" | "right" | "mid" }) => (
    <div
      className="flex flex-col items-center"
      style={{ transformOrigin: `50% 0`, width: s.ball }}
    >
      <motion.div
        className="flex flex-col items-center"
        style={{ transformOrigin: `50% 0` }}
        animate={
          swing === "left"
            ? { rotate: [0, 32, 0, 0], x: [0, -s.string * 0.5, 0, 0] }
            : swing === "right"
              ? { rotate: [0, 0, -32, 0], x: [0, 0, s.string * 0.5, 0] }
              : { x: [0, 1, 0, -1, 0] }
        }
        transition={
          swing === "mid"
            ? { duration: period, repeat: Infinity, ease: "easeInOut", times: [0, 0.1, 0.5, 0.6, 1] }
            : { duration: period, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.5, 1] }
        }
      >
        <span className="w-px bg-[hsl(var(--border))]" style={{ height: s.string }} />
        <span className={clsx("rounded-full", c)} style={{ width: s.ball, height: s.ball }} />
      </motion.div>
    </div>
  );

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={clsx("inline-flex select-none", className)}
      style={{ gap: s.gap }}
      {...props}
    >
      <Ball swing="left" />
      <Ball swing="mid" />
      <Ball swing="mid" />
      <Ball swing="mid" />
      <Ball swing="right" />
    </div>
  );
});
CradleLoader.displayName = "CradleLoader";

export { CradleLoader };

export default function CradleLoaderDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <CradleLoader size="sm" />
      <CradleLoader />
      <CradleLoader size="lg" color="muted" />
    </div>
  );
}
