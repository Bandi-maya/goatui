"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ChipOption {
  value: string;
  label?: React.ReactNode;
}

export interface ChipCheckGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly (string | ChipOption)[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Accessible name for the group. */
  "aria-label": string;
}

/** Multi-select chips. Each chip is a checkbox with a tick that slides in. */
const ChipCheckGroup = React.forwardRef<HTMLDivElement, ChipCheckGroupProps>(
  ({ options, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<string[]>(defaultValue);
    const selected = value ?? inner;
    const reduce = useReducedMotion();
    const toggle = (v: string) => {
      const next = selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v];
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    return (
      <div ref={ref} role="group" className={cn("flex flex-wrap gap-2", className)} {...props}>
        {options.map((o) => {
          const opt = typeof o === "string" ? { value: o, label: o } : { value: o.value, label: o.label ?? o.value };
          const on = selected.includes(opt.value);
          return (
            <motion.button
              key={opt.value}
              type="button"
              role="checkbox"
              aria-checked={on}
              data-state={on ? "checked" : "unchecked"}
              whileTap={reduce ? undefined : { scale: 0.96 }}
              onClick={() => toggle(opt.value)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                on ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/50"
              )}
            >
              <span
                aria-hidden
                className={cn("grid place-items-center overflow-hidden transition-all duration-150", on ? "w-3.5 opacity-100" : "w-0 opacity-0")}
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8.5l3.2 3.2L13 4.8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {opt.label}
            </motion.button>
          );
        })}
      </div>
    );
  }
);
ChipCheckGroup.displayName = "ChipCheckGroup";

export { ChipCheckGroup };
