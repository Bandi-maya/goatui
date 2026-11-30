"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import type { FlowStep } from "./flow-types";

export interface SegmentStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  steps: readonly FlowStep[];
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
}

/** Chapter bar. Each step is a segment that fills when reached, with a marker that springs to the active one. */
const SegmentStepper = React.forwardRef<HTMLDivElement, SegmentStepperProps>(
  ({ steps, current, defaultCurrent = 0, onCurrentChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = useControllable(current, defaultCurrent, onCurrentChange);
    const n = Math.max(steps.length, 1);
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div className="relative flex gap-1">
          {steps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-current={i === index ? "step" : undefined}
              aria-label={`${i + 1} of ${steps.length}: ${s.label}`}
              onClick={() => setIndex(i)}
              className="group flex h-6 flex-1 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className={cn("block h-1.5 w-full rounded-full transition-colors", i <= index ? "bg-primary" : "bg-border group-hover:bg-muted-foreground")} />
            </button>
          ))}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-background"
            initial={false}
            animate={{ left: `${((index + 0.5) / n) * 100}%` }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }}
          />
        </div>
        <p className="mt-1 flex items-baseline justify-between text-xs text-muted-foreground" aria-live="polite">
          <span className="font-medium text-foreground">{steps[index]?.label}</span>
          <span className="tabular-nums">{index + 1} / {steps.length}</span>
        </p>
      </div>
    );
  }
);
SegmentStepper.displayName = "SegmentStepper";

export { SegmentStepper };
