"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SlidingToggleGroupOption {
  value: string;
  label: React.ReactNode;
}

export interface SlidingToggleGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: SlidingToggleGroupOption[];
  type?: "single" | "multiple";
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  label?: string;
}

const DEFAULT_OPTIONS: SlidingToggleGroupOption[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

const SlidingToggleGroup = React.forwardRef<HTMLDivElement, SlidingToggleGroupProps>(
  ({ className, options = DEFAULT_OPTIONS, type = "single", value, defaultValue = ["week"], onChange, label = "View", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [inner, setInner] = React.useState<string[]>(defaultValue);
    const current = value ?? inner;

    const toggle = (v: string) => {
      let next: string[];
      if (type === "single") next = current.includes(v) ? [] : [v];
      else next = current.includes(v) ? current.filter((x) => x !== v) : [...current, v];
      if (value === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        role="group"
        aria-label={label}
        className={cn("inline-flex max-w-full items-center gap-0.5 rounded-md border border-border bg-muted/40 p-0.5", className)}
        {...props}
      >
        {options.map((opt) => {
          const on = current.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(opt.value)}
              className={cn(
                "relative flex min-h-9 items-center justify-center rounded-sm px-3 text-xs font-semibold transition-colors",
                on ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {on && (
                <motion.span
                  layoutId={reduceMotion ? undefined : "goat-tg-pill"}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-sm bg-card shadow-sm"
                />
              )}
              <span className="relative">{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }
);
SlidingToggleGroup.displayName = "SlidingToggleGroup";

export { SlidingToggleGroup };
