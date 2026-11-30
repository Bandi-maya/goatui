"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ToggleGroupOption {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
  "aria-label"?: string;
}

interface BaseProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly ToggleGroupOption[];
  size?: "sm" | "md";
  "aria-label": string;
}
export interface ToggleGroupSingleProps extends BaseProps {
  type?: "single";
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}
export interface ToggleGroupMultipleProps extends BaseProps {
  type: "multiple";
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
}
export type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps;

/** Row of connected toggle buttons. Single mode is a radio group, multiple mode uses aria-pressed. */
const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>((props, ref) => {
  const { options, size = "md", className, type: _t, value: _v, defaultValue: _d, onValueChange: _o, ...rest } = props as BaseProps & {
    type?: "single" | "multiple";
    value?: unknown;
    defaultValue?: unknown;
    onValueChange?: unknown;
  };
  const multiple = props.type === "multiple";
  const [inner, setInner] = React.useState<string[]>(() => {
    const d = props.defaultValue;
    return d == null ? [] : Array.isArray(d) ? [...d] : [d as string];
  });
  const controlled = props.value !== undefined;
  const selected: string[] = controlled ? (props.value == null ? [] : Array.isArray(props.value) ? [...props.value] : [props.value as string]) : inner;
  const commit = (next: string[]) => {
    if (!controlled) setInner(next);
    if (props.type === "multiple") props.onValueChange?.(next);
    else props.onValueChange?.(next[0] ?? null);
  };
  const press = (v: string) => {
    if (multiple) commit(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
    else commit(selected[0] === v ? [] : [v]);
  };
  return (
    <div ref={ref} role={multiple ? "group" : "radiogroup"} className={cn("inline-flex rounded-xl border border-border bg-card p-0.5", className)} {...rest}>
      {options.map((o) => {
        const on = selected.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            disabled={o.disabled}
            aria-label={o["aria-label"]}
            {...(multiple ? { "aria-pressed": on } : { role: "radio", "aria-checked": on })}
            data-state={on ? "on" : "off"}
            onClick={() => press(o.value)}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center rounded-[10px] px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
              size === "sm" ? "min-h-8" : "min-h-10",
              on ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
});
ToggleGroup.displayName = "ToggleGroup";

export { ToggleGroup };
