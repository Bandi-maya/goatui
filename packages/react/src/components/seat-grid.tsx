"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SeatGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Total seats, numbered from 1. */
  count: number;
  /** Seat numbers (1-based) that cannot be chosen. */
  taken?: readonly number[];
  /** Maximum selectable seats. Default: no limit. */
  max?: number;
  columns?: number;
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
}

/** A grid of checkboxes with a selection limit and unavailable cells. Seat numbers are 1-based. */
const SeatGrid = React.forwardRef<HTMLDivElement, SeatGridProps>(
  ({ count, taken = [], max, columns = 5, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<number[]>(defaultValue);
    const sel = value ?? inner;
    const limit = max ?? Infinity;
    const toggle = (n: number) => {
      const next = sel.includes(n) ? sel.filter((x) => x !== n) : sel.length < limit ? [...sel, n] : sel;
      if (next === sel) return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    return (
      <div
        ref={ref}
        role="group"
        className={cn("inline-grid gap-1", className)}
        style={{ gridTemplateColumns: `repeat(${columns}, 44px)` }}
        {...props}
      >
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => {
          const t = taken.includes(n);
          const on = sel.includes(n);
          const lock = !on && sel.length >= limit;
          return (
            <button
              key={n}
              type="button"
              role="checkbox"
              aria-checked={on}
              aria-label={`Seat ${n}`}
              disabled={t || lock}
              onClick={() => toggle(n)}
              className={cn(
                "grid size-11 place-items-center rounded-xl text-xs font-medium transition-[transform,background-color] duration-100 active:scale-[0.97] disabled:cursor-not-allowed",
                FOCUS_RING,
                on
                  ? "bg-primary text-primary-foreground"
                  : t
                    ? "bg-muted text-muted-foreground/40"
                    : lock
                      ? "border border-border text-muted-foreground/50"
                      : "border border-border text-foreground hover:bg-muted"
              )}
            >
              {n}
            </button>
          );
        })}
      </div>
    );
  }
);
SeatGrid.displayName = "SeatGrid";

export { SeatGrid };
