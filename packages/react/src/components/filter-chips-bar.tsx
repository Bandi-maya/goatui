"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface FilterChip {
  id: string;
  label: string;
  count?: number;
}

export interface FilterChipsBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  chips?: FilterChip[];
  selected?: string[];
  defaultSelected?: string[];
  onChange?: (selected: string[]) => void;
  /** single = radio behavior. */
  selectionMode?: "single" | "multi";
  /** Horizontally scrollable. */
  scrollable?: boolean;
}

/** Toggle-chip filter bar (gallery filter-chips patterns generalized to a standalone bar). */
export const FilterChipsBar = React.forwardRef<HTMLDivElement, FilterChipsBarProps>(function FilterChipsBar(
  { className, chips = [], selected, defaultSelected = [], onChange, selectionMode = "multi", scrollable = true, ...props }, ref
) {
  const [internal, setInternal] = React.useState(defaultSelected);
  const sel = selected ?? internal;

  const toggle = (id: string) => {
    const next = selectionMode === "single"
      ? (sel.includes(id) ? [] : [id])
      : (sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]);
    if (!selected) setInternal(next);
    onChange?.(next);
  };

  return (
    <div
      ref={ref}
      role={selectionMode === "single" ? "radiogroup" : "group"}
      aria-label="Filters"
      className={cn("flex gap-2", scrollable ? "overflow-x-auto pb-1" : "flex-wrap", className)}
      {...props}
    >
      {chips.map((chip) => {
        const on = sel.includes(chip.id);
        return (
          <button
            key={chip.id}
            type="button"
            role={selectionMode === "single" ? "radio" : undefined}
            aria-checked={selectionMode === "single" ? on : undefined}
            aria-pressed={selectionMode === "multi" ? on : undefined}
            onClick={() => toggle(chip.id)}
            className={cn(
              "min-h-8 shrink-0 whitespace-nowrap rounded-full border px-3 text-sm font-medium transition-colors",
              FOCUS_RING,
              on ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:bg-muted"
            )}
          >
            {chip.label}
            {chip.count != null && <span className={cn("ms-1.5 text-xs tabular-nums", on ? "text-primary-foreground/80" : "text-muted-foreground")}>{chip.count}</span>}
          </button>
        );
      })}
    </div>
  );
});
