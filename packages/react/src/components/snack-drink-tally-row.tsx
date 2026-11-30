"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SnackDrinkTallyRowProps extends Base {
  item: string;
  count: number;
  onCountChange: (count: number) => void;
}

/** Tally for a snack or drink, with minus and plus. Never goes below zero. */
export const SnackDrinkTallyRow = React.forwardRef<HTMLDivElement, SnackDrinkTallyRowProps>(({ item, count, onCountChange, className, label, ...props }, ref) => {
  const b = "grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-sm font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="group" aria-label={label ?? item} className={cn("box-border flex w-full max-w-sm items-center gap-3 rounded-xl border border-border bg-card px-3 py-2", className)} {...props}>
      <span className="w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{item}</span>
      <button type="button" disabled={count <= 0} onClick={() => onCountChange(count - 1)} aria-label={`Fewer ${item}`} className={b}>{"\u2212"}</button>
      <span className="w-6 text-center text-sm font-bold tabular-nums text-foreground" aria-live="polite">{count}</span>
      <button type="button" onClick={() => onCountChange(count + 1)} aria-label={`More ${item}`} className={b}>+</button>
    </div>
  );
});
SnackDrinkTallyRow.displayName = "SnackDrinkTallyRow";
