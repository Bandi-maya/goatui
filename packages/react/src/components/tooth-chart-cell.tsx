"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type ToothState = "sound" | "filled" | "crown" | "watch" | "missing";

export interface ToothChartCellProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  tooth?: number;
  state?: ToothState;
  selected?: boolean;
  onSelect?: (tooth: number) => void;
}

const STATE_META: Record<ToothState, { label: string; tone: string }> = {
  sound: { label: "Sound", tone: "border-border bg-background text-muted-foreground" },
  filled: { label: "Filled", tone: "border-primary/40 bg-primary/10 text-primary" },
  crown: { label: "Crown", tone: "border-warning/40 bg-warning/10 text-warning" },
  watch: { label: "Watch", tone: "border-destructive/40 bg-destructive/10 text-destructive" },
  missing: { label: "Missing", tone: "border-border bg-muted text-muted-foreground line-through" },
};

/** Tooth chart cell: one numbered tooth with its charting state. */
export const ToothChartCell = React.forwardRef<HTMLButtonElement, ToothChartCellProps>(function ToothChartCell(
  { className, tooth = 14, state = "filled", selected = false, onSelect, ...props }, ref
) {
  const meta = STATE_META[state];
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onSelect?.(tooth)}
      aria-pressed={selected}
      aria-label={`Tooth ${tooth}: ${meta.label}`}
      className={cn(
        "flex size-11 flex-col items-center justify-center rounded-lg border text-xs transition-colors duration-150 ease-out motion-reduce:transition-none",
        meta.tone,
        selected && "ring-2 ring-primary ring-offset-1 ring-offset-background",
        FOCUS_RING,
        className
      )}
      {...props}
    >
      <span className="font-bold tabular-nums">{tooth}</span>
      <span className="text-[8px] font-medium uppercase tracking-wide no-underline">{meta.label}</span>
    </button>
  );
});
