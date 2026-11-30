"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface AdjustmentSliderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** e.g. "Brightness". */
  label?: string;
  value?: number;
  min?: number;
  max?: number;
  onValueChange?: (value: number) => void;
  onReset?: () => void;
}

/** Adjustment slider row: one labelled photo adjustment (brightness, contrast, ...) with reset. */
export const AdjustmentSliderRow = React.forwardRef<HTMLDivElement, AdjustmentSliderRowProps>(function AdjustmentSliderRow(
  { className, label, value = 0, min = -100, max = 100, onValueChange, onReset, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full max-w-sm items-center gap-3", className)} {...props}>
      <p className="w-24 shrink-0 truncate text-xs font-medium text-foreground">{label}</p>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onValueChange?.(Number(e.target.value))}
        className="h-1 min-w-0 flex-1 cursor-pointer accent-primary"
      />
      <span className="w-10 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{value > 0 ? `+${value}` : value}</span>
      {onReset && (
        <button type="button" onClick={onReset} disabled={value === 0} className={cn("shrink-0 rounded text-xs font-medium text-primary disabled:opacity-30", FOCUS_RING)}>
          Reset
        </button>
      )}
    </div>
  );
});
