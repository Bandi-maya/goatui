"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface MilkAlternativeOptionChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title" | "onChange"> {
  milk?: string;
  extra?: number;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Milk alternative option chip: a milk choice with its extra charge, toggled on and off. */
export const MilkAlternativeOptionChip = React.forwardRef<HTMLButtonElement, MilkAlternativeOptionChipProps>(function MilkAlternativeOptionChip(
  { className, milk = "Oat milk", extra = 40, selected = false, onSelectedChange, onClick, ...props }, ref
) {
  const [on, setOn] = React.useState(selected);
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={on}
      onClick={(e) => { setOn(!on); onSelectedChange?.(!on); onClick?.(e); }}
      className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-foreground", FOCUS_RING, className)}
      {...props}
    >
      <span className="break-words">{milk}</span>
      <span className="tabular-nums opacity-80">{extra === 0 ? "no charge" : `+${extra}`}</span>
    </button>
  );
});
