import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface EqualizerLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg";
  color?: "primary" | "muted" | "foreground";
  bars?: number;
}

const SIZES = {
  sm: { h: 16, w: 3, gap: 2 },
  default: { h: 26, w: 4, gap: 3 },
  lg: { h: 38, w: 5, gap: 4 },
} as const;

const COLORS = {
  primary: "bg-[hsl(var(--primary))]",
  muted: "bg-[hsl(var(--muted-foreground))]",
  foreground: "bg-[hsl(var(--foreground))]",
} as const;

// Bars breathe at slightly different tempos, so the pattern never visibly
// loops - like a real level meter, not a metronome.
const TEMPO = [0.9, 1.15, 0.8, 1.05, 0.95, 1.25, 0.85, 1.1];

const EqualizerLoader = React.forwardRef<HTMLDivElement, EqualizerLoaderProps>((
  { className, size = "default", color = "primary", bars = 5, ...props },
  ref
) => {
  const s = SIZES[size] || SIZES.default;
  const c = COLORS[color] || COLORS.primary;
  const count = Math.max(3, Math.min(8, bars));

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={clsx("inline-flex items-end select-none", className)}
      style={{ height: s.h, gap: s.gap }}
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          className={clsx("rounded-full", c)}
          style={{ width: s.w, height: "100%", originY: 1 }}
          animate={{ scaleY: [0.25, 1, 0.35, 0.85, 0.25] }}
          transition={{
            duration: TEMPO[i % TEMPO.length],
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.08,
          }}
        />
      ))}
    </div>
  );
});
EqualizerLoader.displayName = "EqualizerLoader";

export { EqualizerLoader };

export default function EqualizerLoaderDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <EqualizerLoader size="sm" bars={4} />
      <EqualizerLoader />
      <EqualizerLoader size="lg" bars={7} color="muted" />
    </div>
  );
}
