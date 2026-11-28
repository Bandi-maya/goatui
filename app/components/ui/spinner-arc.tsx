import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface ArcSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg" | "xl";
  color?: "primary" | "muted" | "foreground";
}

const SIZES = { sm: 16, default: 24, lg: 36, xl: 48 } as const;

const COLORS = {
  primary: "hsl(var(--primary))",
  muted: "hsl(var(--muted-foreground))",
  foreground: "hsl(var(--foreground))",
} as const;

// A single arc that grows and shrinks as it travels the ring (dash-offset
// sweep), so the head accelerates and the tail catches up - the classic
// indeterminate ring, but with an elastic feel instead of a constant spin.
const ArcSpinner = React.forwardRef<HTMLDivElement, ArcSpinnerProps>((
  { className, size = "default", color = "primary", ...props },
  ref
) => {
  const d = SIZES[size] || SIZES.default;
  const stroke = Math.max(2, d / 12);
  const r = (d - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={clsx("inline-flex select-none", className)}
      style={{ width: d, height: d }}
      {...props}
    >
      <motion.svg
        width={d}
        height={d}
        viewBox={`0 0 ${d} ${d}`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx={d / 2}
          cy={d / 2}
          r={r}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={stroke}
          opacity={0.4}
        />
        <motion.circle
          cx={d / 2}
          cy={d / 2}
          r={r}
          fill="none"
          stroke={COLORS[color] || COLORS.primary}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: [c * 0.98, c * 0.25, c * 0.98] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>
    </div>
  );
});
ArcSpinner.displayName = "ArcSpinner";

export { ArcSpinner };

export default function ArcSpinnerDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <ArcSpinner size="sm" />
      <ArcSpinner />
      <ArcSpinner size="lg" color="muted" />
      <ArcSpinner size="xl" />
    </div>
  );
}
