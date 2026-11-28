import * as React from "react"
import { motion } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface ProgressTrackProps extends React.HTMLAttributes<HTMLDivElement> {
  steps?: string[];
  current?: number; // 0-based index of the active step; earlier steps are done
}

// Milestone tracker for orders, shipping and multi-step flows: labeled nodes
// on a rail, with the rail filling up to the active node. Labels sit under
// the nodes and the row wraps to two columns at phone width instead of
// squeezing tiny labels together.
const ProgressTrack = React.forwardRef<HTMLDivElement, ProgressTrackProps>((
  { className, steps = ["Ordered", "Packed", "Shipped", "Delivered"], current = 2, ...props },
  ref
) => {
  const n = Math.max(2, Math.min(6, steps.length));
  const cur = Math.min(n - 1, Math.max(0, current));
  const items = steps.slice(0, n);
  const fillPct = (cur / (n - 1)) * 100;

  return (
    <div ref={ref} className={clsx("w-full", className)} {...props}>
      <div className="relative">
        {/* rail */}
        <div className="absolute left-0 right-0 top-3 h-1 rounded-full bg-[hsl(var(--muted))] sm:top-3.5" />
        <motion.div
          className="absolute left-0 top-3 h-1 rounded-full bg-[hsl(var(--primary))] sm:top-3.5"
          initial={false}
          animate={{ width: `${fillPct}%` }}
          transition={{ type: "spring", stiffness: 160, damping: 26 }}
        />
        <div className="relative flex justify-between">
          {items.map((label, i) => {
            const done = i < cur;
            const active = i === cur;
            return (
              <div key={label} className="flex w-14 flex-col items-center gap-1.5 sm:w-16 sm:gap-2">
                <span
                  className={clsx(
                    "flex h-6 w-6 items-center justify-center rounded-full border-2 sm:h-7 sm:w-7",
                    done || active
                      ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                      : "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))]"
                  )}
                >
                  {done ? (
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} strokeWidth={2} />
                  ) : (
                    <span className={clsx("block rounded-full", active ? "h-2 w-2 bg-[hsl(var(--primary-foreground))]" : "h-1.5 w-1.5 bg-[hsl(var(--muted-foreground))/0.5]")} />
                  )}
                </span>
                <span
                  className={clsx(
                    "text-center text-[11px] leading-tight sm:text-xs",
                    active ? "font-semibold text-[hsl(var(--foreground))]" : "text-[hsl(var(--muted-foreground))]"
                  )}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
ProgressTrack.displayName = "ProgressTrack";

export { ProgressTrack };

export default function ProgressTrackDemo() {
  const [step, setStep] = React.useState(2);
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-5 sm:gap-6">
      <ProgressTrack current={step} />
      <div className="flex gap-2">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3.5 py-1.5 text-xs font-semibold text-[hsl(var(--foreground))] transition-transform active:scale-95"
        >
          Back
        </button>
        <button
          onClick={() => setStep((s) => Math.min(3, s + 1))}
          className="rounded-full bg-[hsl(var(--primary))] px-3.5 py-1.5 text-xs font-semibold text-[hsl(var(--primary-foreground))] transition-transform active:scale-95"
        >
          Advance
        </button>
      </div>
    </div>
  );
}
