import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SonarLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg";
  color?: "primary" | "muted";
  rings?: number;
}

const SIZES = { sm: 28, default: 44, lg: 64 } as const;

// A core dot emitting sonar pings: rings expand from the centre and dissolve
// as they reach the edge, each a beat behind the last. Used for searching,
// scanning and locating states.
const SonarLoader = React.forwardRef<HTMLDivElement, SonarLoaderProps>((
  { className, size = "default", color = "primary", rings = 3, ...props },
  ref
) => {
  const d = SIZES[size] || SIZES.default;
  const ringCount = Math.max(2, Math.min(4, rings));
  const period = 1.8;
  const stroke = color === "primary" ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))";

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={clsx("relative inline-flex items-center justify-center select-none", className)}
      style={{ width: d, height: d }}
      {...props}
    >
      {Array.from({ length: ringCount }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border"
          style={{ borderColor: stroke, inset: 0 }}
          initial={{ scale: 0.15, opacity: 0 }}
          animate={{ scale: [0.15, 1], opacity: [0.7, 0] }}
          transition={{
            duration: period,
            repeat: Infinity,
            ease: "easeOut",
            delay: (period / ringCount) * i,
          }}
        />
      ))}
      <motion.span
        className="rounded-full"
        style={{ width: d * 0.18, height: d * 0.18, backgroundColor: stroke }}
        animate={{ scale: [1, 0.8, 1] }}
        transition={{ duration: period / ringCount, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
});
SonarLoader.displayName = "SonarLoader";

export { SonarLoader };

export default function SonarLoaderDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <SonarLoader size="sm" rings={2} />
      <SonarLoader />
      <SonarLoader size="lg" color="muted" />
    </div>
  );
}
