import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface GridLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg";
  color?: "primary" | "muted";
}

const SIZES = {
  sm: { cell: 5, gap: 2.5 },
  default: { cell: 8, gap: 4 },
  lg: { cell: 11, gap: 5 },
} as const;

// A 3x3 matrix where a pulse ripples outward from the centre cell, wave
// after wave - distance-based delays make it read as a ripple in a grid,
// not nine blinking squares.
const CELLS = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
  const x = i % 3;
  const y = Math.floor(i / 3);
  return { i, dist: Math.hypot(x - 1, y - 1) };
});

const GridLoader = React.forwardRef<HTMLDivElement, GridLoaderProps>((
  { className, size = "default", color = "primary", ...props },
  ref
) => {
  const s = SIZES[size] || SIZES.default;

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={clsx("inline-grid select-none", className)}
      style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: s.gap }}
      {...props}
    >
      {CELLS.map(({ i, dist }) => (
        <motion.span
          key={i}
          className={clsx(
            "rounded-[2px]",
            color === "primary" ? "bg-[hsl(var(--primary))]" : "bg-[hsl(var(--muted-foreground))]"
          )}
          style={{ width: s.cell, height: s.cell }}
          animate={{ scale: [1, 0.35, 1], opacity: [1, 0.3, 1] }}
          transition={{
            duration: 1.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: dist * 0.22,
          }}
        />
      ))}
    </div>
  );
});
GridLoader.displayName = "GridLoader";

export { GridLoader };

export default function GridLoaderDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <GridLoader size="sm" />
      <GridLoader />
      <GridLoader size="lg" color="muted" />
    </div>
  );
}
