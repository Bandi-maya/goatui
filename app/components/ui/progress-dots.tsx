import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface ProgressDotsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  total?: number;
  current?: number; // 0-based
  onSelect?: (index: number) => void;
  size?: "sm" | "default" | "lg";
}

const DOT = { sm: 6, default: 8, lg: 10 } as const;

// Page-indicator dots for onboarding and carousels: the active dot stretches
// into a capsule, done dots stay full, upcoming dots stay faint. The stretch
// springs between positions instead of snapping.
const ProgressDots = React.forwardRef<HTMLDivElement, ProgressDotsProps>((
  { className, total = 5, current = 1, onSelect, size = "default", ...props },
  ref
) => {
  const n = Math.max(2, Math.min(12, total));
  const cur = Math.min(n - 1, Math.max(0, current));
  const d = DOT[size] || DOT.default;

  return (
    <div
      ref={ref}
      role="tablist"
      aria-label={`Step ${cur + 1} of ${n}`}
      className={clsx("inline-flex items-center select-none", className)}
      style={{ gap: d * 0.75 }}
      {...props}
    >
      {Array.from({ length: n }).map((_, i) => {
        const active = i === cur;
        const done = i < cur;
        return (
          <motion.button
            key={i}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={`Go to step ${i + 1}`}
            disabled={!onSelect}
            onClick={() => onSelect?.(i)}
            className={clsx(
              "rounded-full p-0 border-0",
              onSelect ? "cursor-pointer" : "cursor-default",
              active || done ? "bg-[hsl(var(--primary))]" : "bg-[hsl(var(--muted-foreground))/0.35]"
            )}
            initial={false}
            animate={{
              width: active ? d * 2.5 : d,
              height: d,
              opacity: active || done ? 1 : 0.6,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
          />
        );
      })}
    </div>
  );
});
ProgressDots.displayName = "ProgressDots";

export { ProgressDots };

export default function ProgressDotsDemo() {
  const [step, setStep] = React.useState(1);
  return (
    <div className="flex w-full flex-col items-center justify-center gap-6 sm:gap-8">
      <ProgressDots total={5} current={step} onSelect={setStep} />
      <div className="flex gap-3">
        <ProgressDots total={4} current={2} size="sm" />
        <ProgressDots total={7} current={4} size="lg" />
      </div>
    </div>
  );
}
