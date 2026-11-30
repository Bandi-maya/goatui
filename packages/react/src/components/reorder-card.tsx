"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ReorderCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  restaurant?: string;
  /** e.g. "Nov 21". */
  date?: string;
  /** Items in the past order. */
  items?: string[];
  /** e.g. "$24.80". */
  total?: string;
  onReorder?: () => void;
}

/** Reorder past order card: a previous order with a one-tap reorder. */
export const ReorderCard = React.forwardRef<HTMLDivElement, ReorderCardProps>(function ReorderCard(
  { className, restaurant, date, items, total, onReorder, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="truncate text-sm font-semibold text-foreground">{restaurant}</p>
        {date && <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{date}</p>}
      </div>
      {items && items.length > 0 && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{items.join(", ")}</p>}
      <div className="mt-3 flex items-center justify-between gap-2">
        {total && <p className="text-sm font-semibold tabular-nums text-foreground">{total}</p>}
        {onReorder && (
          <button type="button" onClick={onReorder} className={cn("rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
            Reorder
          </button>
        )}
      </div>
    </div>
  );
});
