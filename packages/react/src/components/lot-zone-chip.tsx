"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface LotZoneChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect" | "title"> {
  zone?: string;
  free?: number;
  total?: number;
  selected?: boolean;
  onSelect?: (zone: string) => void;
}

/** Lot map zone chip: selectable zone with free and total bays. */
export const LotZoneChip = React.forwardRef<HTMLButtonElement, LotZoneChipProps>(function LotZoneChip(
  { className, zone = "Zone A", free = 18, total = 40, selected = false, onSelect, ...props }, ref
) {
  const full = free === 0;
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect?.(zone)}
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors duration-150 ease-out motion-reduce:transition-none",
        selected ? "border-primary bg-primary/10 font-medium text-primary" : "border-border bg-background text-muted-foreground hover:text-foreground",
        FOCUS_RING,
        className
      )}
      {...props}
    >
      <span className="break-words">{zone}</span>
      <span className={cn("shrink-0 tabular-nums", full ? "font-semibold text-destructive" : selected ? "text-primary/70" : "text-muted-foreground/80")}>
        {full ? "full" : `${free} free`}
      </span>
    </button>
  );
});
