"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FxCheck, FxChevronLeft } from "./forms-extras-shared";

export interface MultiStepFormHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  steps?: string[];
  current?: number; // 0-based
  title?: string;
  onBack?: () => void;
  onStepClick?: (index: number) => void;
}

const DEFAULT_STEPS = ["Account", "Profile", "Preferences", "Review"];

const MultiStepFormHeader = React.forwardRef<HTMLDivElement, MultiStepFormHeaderProps>(
  ({ className, steps = DEFAULT_STEPS, current = 0, title, onBack, onStepClick, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const clamped = Math.min(Math.max(current, 0), steps.length - 1);
    const pct = steps.length > 1 ? (clamped / (steps.length - 1)) * 100 : 100;

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-t-md border border-b-0 border-border bg-card p-3 sm:p-4", className)}
        {...props}
      >
        <div className="flex items-center gap-2">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Back a step"
              disabled={clamped === 0}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted disabled:opacity-40"
            >
              <FxChevronLeft size={15} />
            </button>
          )}
          <div className="min-w-0 flex-1">
            {title && <h3 className="truncate text-sm font-bold tracking-tight text-foreground sm:text-base">{title}</h3>}
            <p className="text-[11px] text-muted-foreground">
              Step {clamped + 1} of {steps.length}: {steps[clamped]}
            </p>
          </div>
        </div>
        <div
          className="mt-3 h-1 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={clamped + 1}
          aria-label="Form progress"
        >
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={false}
            animate={{ width: `${Math.max(pct, 100 / steps.length)}%` }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
        <ol className="mt-3 hidden justify-between sm:flex">
          {steps.map((step, i) => {
            const done = i < clamped;
            const active = i === clamped;
            return (
              <li key={step}>
                <button
                  type="button"
                  disabled={!onStepClick || i > clamped}
                  onClick={() => onStepClick?.(i)}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-1.5 rounded-sm px-1 text-[11px] font-semibold transition-colors",
                    active ? "text-foreground" : done ? "text-primary" : "text-muted-foreground",
                    onStepClick && i <= clamped && "hover:text-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border text-[10px]",
                      done ? "border-primary bg-primary text-primary-foreground" : active ? "border-primary text-primary" : "border-border"
                    )}
                  >
                    {done ? <FxCheck size={10} strokeWidth={3} /> : i + 1}
                  </span>
                  {step}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
);
MultiStepFormHeader.displayName = "MultiStepFormHeader";

export { MultiStepFormHeader };
