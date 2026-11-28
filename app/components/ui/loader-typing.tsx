import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface TypingLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg";
  bubble?: boolean;
}

const SIZES = {
  sm: { dot: 5, gap: 3, lift: 3 },
  default: { dot: 7, gap: 4, lift: 4 },
  lg: { dot: 9, gap: 5, lift: 5 },
} as const;

// Chat-style typing indicator. Each dot hops with a fast rise and a soft
// landing squash - a small physical bounce, not a mechanical up-down.
const TypingLoader = React.forwardRef<HTMLDivElement, TypingLoaderProps>((
  { className, size = "default", bubble = true, ...props },
  ref
) => {
  const s = SIZES[size] || SIZES.default;

  const dots = (
    <span className="inline-flex items-center" style={{ gap: s.gap, height: s.dot + s.lift }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="rounded-full bg-[hsl(var(--muted-foreground))]"
          style={{ width: s.dot, height: s.dot, originY: 1 }}
          animate={{ y: [0, -s.lift, 0], scaleY: [1, 1, 0.8, 1] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            times: [0, 0.28, 0.55, 0.7],
            ease: ["easeOut", "easeIn", "easeOut"],
            delay: i * 0.15,
          }}
        />
      ))}
    </span>
  );

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Typing"
      className={clsx(
        "inline-flex select-none",
        bubble &&
          "rounded-2xl rounded-bl-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))] px-3 py-2 sm:px-3.5 sm:py-2.5",
        className
      )}
      {...props}
    >
      {dots}
    </div>
  );
});
TypingLoader.displayName = "TypingLoader";

export { TypingLoader };

export default function TypingLoaderDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-4 sm:gap-6">
      <TypingLoader size="sm" />
      <TypingLoader />
      <TypingLoader size="lg" bubble={false} />
    </div>
  );
}
