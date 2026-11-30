"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface ChoiceChipOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface Base extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly ChoiceChipOption[];
}
export interface ChoiceChipsSingleProps extends Base {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}
export interface ChoiceChipsMultiProps extends Base {
  multiple: true;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
}
export type ChoiceChipsProps = ChoiceChipsSingleProps | ChoiceChipsMultiProps;

/** A row of chips, one choice (sizes) or many (filters). Pressing the selected chip in single mode clears it. */
const ChoiceChips = React.forwardRef<HTMLDivElement, ChoiceChipsProps>((props, ref) => {
  const { options, className, multiple, value, defaultValue, onValueChange, ...rest } = props as ChoiceChipsProps & { multiple?: boolean; value?: unknown; defaultValue?: unknown; onValueChange?: (v: never) => void };
  const [sel, setSel] = useControllable<unknown>(value, defaultValue ?? (multiple ? [] : null), onValueChange as (v: unknown) => void);
  const isOn = (v: string) => (multiple ? (sel as string[]).includes(v) : sel === v);
  const toggle = (v: string) => {
    if (multiple) {
      const a = sel as string[];
      setSel(a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);
    } else setSel(sel === v ? null : v);
  };
  return (
    <div ref={ref} role="group" className={cn("flex flex-wrap gap-2", className)} {...rest}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={isOn(o.value)}
          disabled={o.disabled}
          onClick={() => toggle(o.value)}
          className={cn(
            "min-h-11 min-w-11 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:line-through disabled:opacity-40",
            isOn(o.value) ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
});
ChoiceChips.displayName = "ChoiceChips";
export { ChoiceChips };
