"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SegmentedOption {
  value: string;
  label: React.ReactNode;
}

export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name for the group. */
  "aria-label": string;
  /** Highlight the last option with the primary color (like an "On" state). Default false. */
  emphasizeLast?: boolean;
}

/** Capsule segmented control with a sliding indicator. Two or more options. */
const SegmentedControl = React.forwardRef<HTMLDivElement, SegmentedControlProps>(
  ({ options, value, defaultValue, onValueChange, emphasizeLast = false, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value);
    const current = value ?? inner;
    const index = Math.max(0, options.findIndex((o) => o.value === current));
    const reduce = useReducedMotion();
    const n = options.length;

    return (
      <div
        ref={ref}
        role="radiogroup"
        data-active={index}
        className={cn("relative grid w-full max-w-xs rounded-full border border-border bg-muted p-[3px]", className)}
        style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}
        {...props}
      >
        <motion.span
          aria-hidden
          className={cn(
            "absolute bottom-[3px] left-[3px] top-[3px] rounded-full shadow-sm",
            emphasizeLast && index === n - 1 ? "bg-primary" : "bg-card"
          )}
          style={{ width: `calc((100% - 6px) / ${n})` }}
          initial={false}
          animate={{ x: `${index * 100}%` }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 26, mass: 0.9 }}
        />
        {options.map((o) => {
          const active = o.value === current;
          const lastOn = emphasizeLast && active && o.value === options[n - 1]?.value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              data-active={active}
              onClick={() => {
                if (value === undefined) setInner(o.value);
                onValueChange?.(o.value);
              }}
              className={cn(
                "relative z-10 flex h-[30px] items-center justify-center rounded-full text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                lastOn ? "text-primary-foreground" : active ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    );
  }
);
SegmentedControl.displayName = "SegmentedControl";

export { SegmentedControl };
