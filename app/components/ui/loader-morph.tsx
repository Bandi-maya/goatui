import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface MorphLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg";
  color?: "primary" | "muted" | "foreground";
}

const SIZES = { sm: 16, default: 26, lg: 38 } as const;

const COLORS = {
  primary: "bg-[hsl(var(--primary))]",
  muted: "bg-[hsl(var(--muted-foreground))]",
  foreground: "bg-[hsl(var(--foreground))]",
} as const;

// One shape cycling circle -> squircle -> square -> squircle while it
// quarter-turns. The floor shadow squashes as the shape "lands" on an edge,
// which is what sells the weight of the thing.
const MorphLoader = React.forwardRef<HTMLDivElement, MorphLoaderProps>((
  { className, size = "default", color = "primary", ...props },
  ref
) => {
  const d = SIZES[size] || SIZES.default;
  const c = COLORS[color] || COLORS.primary;
  const step = 0.7; // seconds per morph step

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={clsx("relative inline-flex select-none", className)}
      style={{ width: d, height: d + Math.max(4, d * 0.22) }}
      {...props}
    >
      <motion.span
        className={clsx("absolute left-0 top-0", c)}
        style={{ width: d, height: d }}
        animate={{
          borderRadius: ["50%", "32%", "14%", "32%", "50%"],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{
          duration: step * 4,
          repeat: Infinity,
          ease: [0.34, 1.2, 0.64, 1], // slight overshoot, spring-like settle
          times: [0, 0.25, 0.5, 0.75, 1],
        }}
      />
      <motion.span
        aria-hidden
        className="absolute bottom-0 left-1/2 rounded-[50%] bg-[hsl(var(--foreground))] opacity-15 blur-[2px]"
        style={{ width: d * 0.9, height: Math.max(3, d * 0.14), x: "-50%" }}
        animate={{ scaleX: [0.7, 0.95, 1, 0.95, 0.7], opacity: [0.1, 0.16, 0.2, 0.16, 0.1] }}
        transition={{ duration: step * 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] }}
      />
    </div>
  );
});
MorphLoader.displayName = "MorphLoader";

export { MorphLoader };

export default function MorphLoaderDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <MorphLoader size="sm" />
      <MorphLoader />
      <MorphLoader size="lg" color="muted" />
    </div>
  );
}
