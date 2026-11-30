"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, springBouncy, useCountUp, type LoaderBaseProps } from "../lib/loader-utils";
import { CheckIcon } from "../lib/icons";

export interface StepRailProgressProps extends LoaderBaseProps {
  /** Step labels, in order. */
  steps: string[];
  /** Zero-based current step index. */
  step: number;
  /** Called when a step dot is clicked. */
  onStepChange?: (step: number) => void;
  /** Heading above the rail. */
  title?: string;
  /** Small caption below the rail. Omit to hide. */
  caption?: string;
  /** Show the animated percent next to the title. */
  showPercent?: boolean;
}

/** Progress rail with clickable step dots and a spring fill. */
export const StepRailProgress = React.forwardRef<HTMLDivElement, StepRailProgressProps>(
  ({ steps, step, onStepChange, title = "Progress", caption, showPercent = true, label, className, ...props }, ref) => {
    const rm = useReducedMotion();
    const count = Math.max(1, steps.length - 1);
    const pct = Math.max(0, Math.min(100, (step / count) * 100));
    const shown = useCountUp(pct, 0.7);
    return (
      <div ref={ref} className={cn("w-full max-w-105", className)} {...props}>
        <div className="flex items-baseline justify-between">
          <h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3>
          {showPercent && <span className="text-sm font-bold tabular-nums text-primary">{shown}%</span>}
        </div>
        <div
          className="relative mx-8 mt-8 mb-12 h-4"
          role="progressbar"
          aria-label={label ?? title}
          aria-valuenow={Math.round(pct)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-muted" />
          <motion.div
            className="absolute left-0 top-1/2 h-1 w-full origin-left -translate-y-1/2 rounded-full bg-primary"
            initial={false}
            animate={{ scaleX: pct / 100 }}
            transition={springSnappy}
          />
          {steps.map((s, i) => {
            const state = i < step ? "done" : i === step ? "now" : "todo";
            return (
              <button
                key={s}
                type="button"
                className="group absolute top-1/2 flex appearance-none border-0 bg-transparent p-0 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ left: `${(i / count) * 100}%` }}
                onClick={() => onStepChange?.(i)}
                aria-label={`${s} (${state})`}
                aria-current={i === step ? "step" : undefined}
              >
                <motion.span
                  className={cn(
                    "grid size-5 place-items-center rounded-full border-2 transition-colors",
                    state === "todo" ? "border-border bg-card" : "border-primary bg-primary text-primary-foreground"
                  )}
                  animate={state === "now" && !rm ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                  transition={{ duration: 1.4, repeat: state === "now" ? Infinity : 0, ease: "easeInOut" }}
                >
                  {state === "done" && <CheckIcon width={11} height={11} strokeWidth={3} />}
                </motion.span>
                <span className="absolute top-6 whitespace-nowrap text-[11px] font-medium text-muted-foreground">{s}</span>
              </button>
            );
          })}
        </div>
        {caption && <p className="m-0 text-xs text-muted-foreground">{caption}</p>}
      </div>
    );
  }
);
StepRailProgress.displayName = "StepRailProgress";
