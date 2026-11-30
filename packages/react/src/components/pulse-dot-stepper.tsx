"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import type { FlowStep } from "./flow-types";

export interface PulseDotStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  steps: readonly FlowStep[];
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
}

/** Compact bar of dots with a pill that springs behind the active step and shows its label. */
const PulseDotStepper = React.forwardRef<HTMLDivElement, PulseDotStepperProps>(
  ({ steps, current, defaultCurrent = 0, onCurrentChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const uid = React.useId();
    const [index, setIndex] = useControllable(current, defaultCurrent, onCurrentChange);
    return (
      <div ref={ref} role="group" aria-label="Progress" className={cn("relative inline-flex items-center gap-1 rounded-full bg-muted p-1", className)} {...props}>
        {steps.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.id}
              type="button"
              aria-label={s.label}
              aria-current={active ? "step" : undefined}
              onClick={() => setIndex(i)}
              className="relative flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {active && (
                <motion.span
                  layoutId={`pulse-pill-${uid}`}
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className={cn("relative flex items-center gap-1.5", active ? "text-primary-foreground" : "text-muted-foreground")}>
                <span aria-hidden className={cn("block h-1.5 w-1.5 rounded-full", i < index ? "bg-primary" : "bg-current opacity-60", active && "bg-current opacity-100")} />
                {active && <span>{s.label}</span>}
              </span>
            </button>
          );
        })}
      </div>
    );
  }
);
PulseDotStepper.displayName = "PulseDotStepper";

export { PulseDotStepper };
