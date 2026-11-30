"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";
import { useControllable } from "../lib/use-controllable";
import type { FlowStep } from "./flow-types";

export interface JournalStepperProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange" | "defaultValue"> {
  steps: readonly FlowStep[];
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
}

/** Vertical journal: a rail on the left and the active step's content unfolding beside it. */
const JournalStepper = React.forwardRef<HTMLOListElement, JournalStepperProps>(
  ({ steps, current, defaultCurrent = 0, onCurrentChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = useControllable(current, defaultCurrent, onCurrentChange);
    return (
      <ol ref={ref} className={cn("m-0 list-none p-0 flex flex-col", className)} {...props}>
        {steps.map((s, i) => {
          const done = i < index;
          const active = i === index;
          return (
            <li key={s.id} className="relative flex gap-3 pb-4 last:pb-0">
              {i < steps.length - 1 && <span aria-hidden className={cn("absolute left-[11px] top-7 bottom-0 w-0.5 rounded-full", done ? "bg-primary" : "bg-border")} />}
              <span
                aria-hidden
                className={cn(
                  "z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium tabular-nums",
                  done || active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"
                )}
              >
                {done ? <CheckIcon className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  aria-expanded={active}
                  aria-current={active ? "step" : undefined}
                  disabled={i > index}
                  onClick={() => setIndex(i)}
                  className="rounded-md text-left text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:text-muted-foreground"
                >
                  {s.label}
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.22, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1 text-sm text-muted-foreground">{s.content ?? s.description}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
    );
  }
);
JournalStepper.displayName = "JournalStepper";

export { JournalStepper };
