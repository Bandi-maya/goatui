"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export type ShelfStatus = "want" | "reading" | "done";

export interface ShelfStatusChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: ShelfStatus;
  defaultValue?: ShelfStatus;
  onChange?: (status: ShelfStatus) => void;
  counts?: Partial<Record<ShelfStatus, number>>;
}

const LABELS: Record<ShelfStatus, string> = { want: "Want to read", reading: "Reading", done: "Done" };

/** Shelf status chips: want / reading / done single-select with optional counts. */
export const ShelfStatusChips = React.forwardRef<HTMLDivElement, ShelfStatusChipsProps>(function ShelfStatusChips(
  { className, value, defaultValue = "reading", onChange, counts = { want: 14, reading: 3, done: 87 }, ...props }, ref
) {
  const [selected, setSelected] = useControllable<ShelfStatus | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  return (
    <div ref={ref} role="radiogroup" aria-label="Shelf status" className={cn("flex w-full flex-wrap gap-1.5", className)} {...props}>
      {(Object.keys(LABELS) as ShelfStatus[]).map((s) => {
        const active = s === selected;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setSelected(s)}
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors duration-150 ease-out motion-reduce:transition-none",
              active ? "border-primary bg-primary/10 font-medium text-primary" : "border-border bg-background text-foreground hover:bg-muted",
              FOCUS_RING
            )}
          >
            <span className="break-words">{LABELS[s]}</span>
            {counts[s] !== undefined && <span className="text-xs tabular-nums opacity-70">{counts[s]}</span>}
          </button>
        );
      })}
    </div>
  );
});
