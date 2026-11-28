import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface OrbitalLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg";
  color?: "primary" | "muted" | "foreground";
  speed?: number; // seconds per revolution
}

const SIZES = {
  sm: { box: 28, core: 6, sat: 4, ring: 1 },
  default: { box: 44, core: 9, sat: 6, ring: 1.5 },
  lg: { box: 64, core: 13, sat: 8, ring: 2 },
} as const;

const COLORS = {
  primary: "text-[hsl(var(--primary))]",
  muted: "text-[hsl(var(--muted-foreground))]",
  foreground: "text-[hsl(var(--foreground))]",
} as const;

// A satellite orbiting a pulsing core. The orbit ring is a hairline so the
// motion reads as physics (a body on a path), not decoration.
const OrbitalLoader = React.forwardRef<HTMLDivElement, OrbitalLoaderProps>((
  { className, size = "default", color = "primary", speed = 1.6, ...props },
  ref
) => {
  const s = SIZES[size] || SIZES.default;
  const c = COLORS[color] || COLORS.primary;

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={clsx("relative inline-flex items-center justify-center select-none", c, className)}
      style={{ width: s.box, height: s.box }}
      {...props}
    >
      {/* orbit path */}
      <span
        className="absolute inset-0 rounded-full border border-current opacity-20"
        style={{ borderWidth: s.ring }}
      />
      {/* pulsing core */}
      <motion.span
        className="absolute rounded-full bg-current"
        style={{ width: s.core, height: s.core }}
        animate={{ scale: [1, 0.72, 1], opacity: [1, 0.65, 1] }}
        transition={{ duration: speed, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* satellite: eases through its revolution like a body on a path */}
      <motion.span
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: speed, repeat: Infinity, ease: [0.45, 0.05, 0.55, 0.95] }}
      >
        <motion.span
          className="absolute left-1/2 top-0 rounded-full bg-current"
          style={{ width: s.sat, height: s.sat, x: "-50%", y: "-50%" }}
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: speed / 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.span>
    </div>
  );
});
OrbitalLoader.displayName = "OrbitalLoader";

export { OrbitalLoader };

export default function OrbitalLoaderDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <OrbitalLoader size="sm" />
      <OrbitalLoader />
      <OrbitalLoader size="lg" color="muted" speed={2.2} />
    </div>
  );
}
