"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";

export interface StepperSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Wrap around at the ends. Default true. */
  loop?: boolean;
  "aria-label": string;
}

/** Previous and next chevrons slide the value sideways. Arrow keys also step. */
const StepperSelect = React.forwardRef<HTMLDivElement, StepperSelectProps>(
  ({ options, value, defaultValue, onValueChange, loop = true, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? options[0]);
    const current = value ?? inner;
    const i = Math.max(0, options.indexOf(current));
    const [dir, setDir] = React.useState(1);
    const reduce = useReducedMotion();
    const go = (d: number) => {
      const n = options.length;
      const raw = i + d;
      const next = loop ? (raw + n) % n : Math.min(n - 1, Math.max(0, raw));
      if (next === i) return;
      setDir(d);
      if (value === undefined) setInner(options[next]);
      onValueChange?.(options[next]);
    };
    const btn = "grid size-11 place-items-center rounded-lg text-foreground transition-transform duration-100 hover:bg-muted active:scale-90 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    return (
      <div
        ref={ref}
        role="group"
        className={cn("flex w-full max-w-xs items-center justify-between rounded-xl border border-border bg-card p-1", className)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
        {...props}
      >
        <button type="button" aria-label="Previous" disabled={!loop && i === 0} onClick={() => go(-1)} className={btn}>
          <Chevron dir="left" />
        </button>
        <div className="relative h-11 flex-1 overflow-hidden text-center" aria-live="polite">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.span
              key={current}
              initial={reduce ? false : { x: dir * 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: dir * -40, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 grid place-items-center text-sm font-medium text-foreground"
            >
              {current}
            </motion.span>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Next" disabled={!loop && i === options.length - 1} onClick={() => go(1)} className={btn}>
          <Chevron dir="right" />
        </button>
      </div>
    );
  }
);
StepperSelect.displayName = "StepperSelect";

export { StepperSelect };
