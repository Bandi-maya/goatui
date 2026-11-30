"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface MetricOption { id: string; label: string }

export interface MetricPickerChipsProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  options: MetricOption[];
  /** Selected metric ids. */
  value: string[];
  onValueChange: (next: string[]) => void;
  /** Most metrics that can be selected. Extra chips disable once reached. */
  max?: number;
}

/** Multi-select metric chips with a selection cap. */
export const MetricPickerChips = React.forwardRef<HTMLDivElement, MetricPickerChipsProps>(({ options, value, onValueChange, max, className, label, ...props }, ref) => {
  const full = max !== undefined && value.length >= max;
  const toggle = (id: string) => onValueChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  return (
    <div ref={ref} role="group" aria-label={label ?? "Metrics"} className={cn("box-border flex w-full flex-wrap gap-1.5", className)} {...props}>
      {options.map((o) => {
        const on = value.includes(o.id);
        const blocked = full && !on;
        return <button key={o.id} type="button" aria-pressed={on} disabled={blocked} onClick={() => toggle(o.id)} className={cn("h-8 appearance-none rounded-full border px-3 text-xs font-medium transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:active:scale-100", on ? "border-primary bg-primary/10 text-primary" : "border-border bg-transparent text-foreground hover:bg-muted")}>{o.label}</button>;
      })}
      {max !== undefined && <span className="self-center pl-1 text-[11px] tabular-nums text-muted-foreground" aria-live="polite">{value.length}/{max}</span>}
    </div>
  );
});
MetricPickerChips.displayName = "MetricPickerChips";
