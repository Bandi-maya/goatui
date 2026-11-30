"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";
import { useControllable } from "../lib/use-controllable";
import type { FlowStep } from "./flow-types";

export interface StepperRailProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange" | "defaultValue"> {
  steps: readonly FlowStep[];
  /** Controlled step index, 0-based. */
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
}

/** Numbered discs on a connector that fills as the flow advances. Completed steps can be revisited. */
const StepperRail = React.forwardRef<HTMLOListElement, StepperRailProps>(
  ({ steps, current, defaultCurrent = 0, onCurrentChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = useControllable(current, defaultCurrent, onCurrentChange);
    const last = Math.max(steps.length - 1, 1);
    return (
      <ol ref={ref} className={cn("m-0 list-none p-0 relative flex items-start justify-between", className)} {...props}>
        <li aria-hidden className="absolute left-8 right-8 top-[22px] -z-0 h-0.5 -translate-y-1/2 rounded-full bg-border">
          <motion.span
            className="block h-full origin-left rounded-full bg-primary"
            initial={false}
            animate={{ width: `${(Math.min(index, last) / last) * 100}%` }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
          />
        </li>
        {steps.map((s, i) => {
          const done = i < index;
          const active = i === index;
          return (
            <li key={s.id} className="relative z-10 flex w-16 flex-col items-center gap-1.5 text-center">
              <button
                type="button"
                disabled={i > index}
                aria-current={active ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${s.label}${done ? ", completed" : ""}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full border text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:cursor-default",
                  done || active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"
                )}
              >
                {done ? <CheckIcon className="h-4 w-4" /> : i + 1}
              </button>
              <span className={cn("text-xs", active ? "font-medium text-foreground" : "text-muted-foreground")}>{s.label}</span>
            </li>
          );
        })}
      </ol>
    );
  }
);
StepperRail.displayName = "StepperRail";

export { StepperRail };
