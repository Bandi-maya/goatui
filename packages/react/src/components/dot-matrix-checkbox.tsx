"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface DotMatrixCheckboxProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "role" | "children"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: React.ReactNode;
}

const GRID = Array.from({ length: 9 }, (_, i) => [i % 3, Math.floor(i / 3)] as const);
const CHECK: readonly (readonly [number, number])[] = [[0, 1.1], [0.5, 1.6], [1, 2.1], [1.5, 1.2], [2, 0.3], [1, 1], [1, 1], [1, 1], [1, 1]];

/** Nine dots that regroup into a tick when checked. */
const DotMatrixCheckbox = React.forwardRef<HTMLButtonElement, DotMatrixCheckboxProps>(
  ({ checked, defaultChecked = false, onCheckedChange, label, className, onClick, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultChecked);
    const on = checked ?? inner;
    const reduce = useReducedMotion();
    return (
      <button
        ref={ref}
        type="button"
        role="checkbox"
        aria-checked={on}
        data-state={on ? "checked" : "unchecked"}
        className={cn("flex min-h-11 items-center gap-4 rounded-xl px-2 text-left transition-transform duration-100 active:scale-[0.97]", FOCUS_RING, className)}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          if (checked === undefined) setInner(!on);
          onCheckedChange?.(!on);
        }}
        {...props}
      >
        <span className={cn("relative size-11 shrink-0 rounded-xl border transition-colors duration-200", on ? "border-transparent bg-primary" : "border-border bg-card")}>
          {GRID.map(([x, y], i) => {
            const t = on ? CHECK[i] : [x, y];
            return (
              <motion.span
                key={i}
                aria-hidden
                className={cn("absolute size-1.5 rounded-full", on ? "bg-primary-foreground" : "bg-muted-foreground/60")}
                initial={false}
                animate={{
                  left: on ? 6 + t[0] * 13 : 7 + t[0] * 11,
                  top: on ? 6 + (t[1] - 0.3) * 13 + 3 : 7 + t[1] * 11,
                  opacity: on && i > 4 ? 0 : 1,
                  scale: on ? 1.1 : 1,
                }}
                transition={reduce ? { duration: 0 } : { duration: 0.28, ease: [0.23, 1, 0.32, 1], delay: i * 0.012 }}
              />
            );
          })}
        </span>
        {label ? <span className="text-sm font-medium text-foreground">{label}</span> : null}
      </button>
    );
  }
);
DotMatrixCheckbox.displayName = "DotMatrixCheckbox";

export { DotMatrixCheckbox };
