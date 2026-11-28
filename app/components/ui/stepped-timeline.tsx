"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface TimelineStep {
  id: string | number;
  label: string;
  description?: string;
}

export interface SteppedTimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  steps?: TimelineStep[];
  initialStep?: number;
  title?: string;
  onStepChange?: (index: number) => void;
}

// Kowalski motion rules: springy but calm, no bounce.
const SPRING = { type: "spring", stiffness: 480, damping: 34, mass: 0.6 } as const;
const TAP = { scale: 0.96 };

function defaultSteps(): TimelineStep[] {
  return [
    { id: 1, label: "Harvest", description: "Find reference patterns" },
    { id: 2, label: "Build", description: "Write self-contained TSX" },
    { id: 3, label: "QA", description: "Check 360/768/1280" },
    { id: 4, label: "Ship", description: "Patch and report" },
  ];
}

const SteppedTimeline = React.forwardRef<HTMLDivElement, SteppedTimelineProps>(
  ({ className, steps = defaultSteps(), initialStep = 1, title = "Progress", onStepChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [current, setCurrent] = React.useState(initialStep);

    const go = (index: number) => {
      const clamped = Math.max(0, Math.min(steps.length - 1, index));
      setCurrent(clamped);
      onStepChange?.(clamped);
    };

    const pct = steps.length > 1 ? (current / (steps.length - 1)) * 100 : 100;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <span className="whitespace-nowrap text-[10px] sm:text-[11px] font-bold text-muted-foreground tabular-nums">
            Step {current + 1} of {steps.length}
          </span>
        </div>

        {/* Stepper */}
        <ol className="relative flex">
          {/* Track */}
          <div className="absolute left-4 right-4 top-[13px] h-0.5 rounded-full bg-muted" />
          <motion.div
            className="absolute left-4 top-[13px] h-0.5 rounded-full bg-primary"
            initial={false}
            animate={{ width: `calc(${pct}% - ${(pct / 100) * 32}px)` }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
          />
          {steps.map((step, i) => {
            const done = i < current;
            const active = i === current;
            return (
              <li key={step.id} className="relative flex-1">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={active ? "step" : undefined}
                  className="group flex w-full flex-col items-center gap-1.5 outline-none"
                >
                  <motion.span
                    whileTap={reduceMotion ? undefined : TAP}
                    transition={SPRING}
                    className={clsx(
                      "relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-colors duration-150",
                      "group-focus-visible:ring-2 group-focus-visible:ring-ring",
                      done
                        ? "border-primary bg-primary text-primary-foreground"
                        : active
                          ? "border-primary bg-card text-primary"
                          : "border-border bg-card text-muted-foreground"
                    )}
                  >
                    {done ? <HugeiconsIcon icon={Tick01Icon} size={12} strokeWidth={2.5} /> : i + 1}
                  </motion.span>
                  <span
                    className={clsx(
                      "text-center text-[10px] sm:text-[11px] font-semibold leading-tight",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {step.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Current step detail */}
        <motion.div
          key={current}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
          className="mt-3 rounded-lg border border-border bg-muted/30 px-2.5 py-2"
        >
          <p className="text-xs sm:text-sm font-semibold text-foreground">{steps[current]?.label}</p>
          {steps[current]?.description && (
            <p className="mt-0.5 text-[11px] sm:text-xs text-muted-foreground">{steps[current].description}</p>
          )}
        </motion.div>

        {/* Controls */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : TAP}
            onClick={() => go(current - 1)}
            disabled={current === 0}
            className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={12} strokeWidth={2} />
            Back
          </motion.button>
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : TAP}
            onClick={() => go(current + 1)}
            disabled={current === steps.length - 1}
            className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-primary-foreground outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
          >
            Next
            <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={2} />
          </motion.button>
        </div>
      </div>
    );
  }
);
SteppedTimeline.displayName = "SteppedTimeline";

export default SteppedTimeline;
