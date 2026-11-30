"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckBox, FOCUS_RING } from "./check-box";

export interface CheckboxOption {
  value: string;
  label: React.ReactNode;
  /** Small text on the right, such as a price. */
  meta?: React.ReactNode;
  disabled?: boolean;
}

export interface CheckboxOptionGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly CheckboxOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  "aria-label": string;
}

/** Option buttons with a checkbox, label and optional right-hand meta. Build totals from onValueChange. */
const CheckboxOptionGroup = React.forwardRef<HTMLDivElement, CheckboxOptionGroupProps>(
  ({ options, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<string[]>(defaultValue);
    const selected = value ?? inner;
    const toggle = (v: string) => {
      const next = selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v];
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    return (
      <div ref={ref} role="group" className={cn("grid grid-cols-1 gap-2 min-[420px]:grid-cols-2", className)} {...props}>
        {options.map((o) => {
          const on = selected.includes(o.value);
          return (
            <button
              key={o.value}
              type="button"
              role="checkbox"
              aria-checked={on}
              disabled={o.disabled}
              onClick={() => toggle(o.value)}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-lg border px-3 text-left text-sm transition-colors duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50",
                FOCUS_RING,
                on ? "border-primary bg-primary/5 text-foreground" : "border-border text-muted-foreground"
              )}
            >
              <CheckBox on={on} size={18} />
              <span className="flex-1 leading-tight">{o.label}</span>
              {o.meta ? <span className="text-xs tabular-nums">{o.meta}</span> : null}
            </button>
          );
        })}
      </div>
    );
  }
);
CheckboxOptionGroup.displayName = "CheckboxOptionGroup";

export { CheckboxOptionGroup };
