"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";
import type { FlowStep } from "./flow-types";

export interface RingStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  steps: readonly FlowStep[];
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
  /** Ring diameter in px. */
  size?: number;
}

/** Circular progress with the step count in the hub, the step name beside it and chevron buttons. */
const RingStepper = React.forwardRef<HTMLDivElement, RingStepperProps>(
  ({ steps, current, defaultCurrent = 0, onCurrentChange, size = 72, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = useControllable(current, defaultCurrent, onCurrentChange);
    const r = (size - 8) / 2;
    const c = 2 * Math.PI * r;
    const frac = steps.length ? (index + 1) / steps.length : 0;
    const btn = "inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";
    return (
      <div ref={ref} className={cn("flex items-center gap-4", className)} {...props}>
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={5} className="stroke-border" />
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              strokeWidth={5}
              strokeLinecap="round"
              className="stroke-primary"
              strokeDasharray={c}
              initial={false}
              animate={{ strokeDashoffset: c * (1 - frac) }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold tabular-nums text-foreground">{index + 1}/{steps.length}</span>
        </div>
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="truncate text-sm font-medium text-foreground">{steps[index]?.label}</p>
          {steps[index]?.description && <p className="truncate text-xs text-muted-foreground">{steps[index]?.description}</p>}
        </div>
        <div className="flex gap-1.5">
          <button type="button" aria-label="Previous step" disabled={index === 0} onClick={() => setIndex(index - 1)} className={btn}><ChevronLeftIcon className="h-4 w-4" /></button>
          <button type="button" aria-label="Next step" disabled={index >= steps.length - 1} onClick={() => setIndex(index + 1)} className={btn}><ChevronRightIcon className="h-4 w-4" /></button>
        </div>
      </div>
    );
  }
);
RingStepper.displayName = "RingStepper";

export { RingStepper };
