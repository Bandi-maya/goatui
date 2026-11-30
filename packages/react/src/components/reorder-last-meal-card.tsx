"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** One-tap reorder of the previous order with its items listed. */
export interface ReorderLastMealCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReorder"> {
  restaurant?: string;
  orderedOn?: string;
  items?: string[];
  total?: number;
  onReorder?: () => void;
}

export const ReorderLastMealCard = React.forwardRef<HTMLDivElement, ReorderLastMealCardProps>(
  function ReorderLastMealCard(
    {
      className,
      restaurant = "Dakshin House",
      orderedOn = "22 Nov",
      items = ["2x Paneer tikka masala", "1x Butter naan", "1x Masala cola"],
      total = 815,
      onReorder,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h4 className="truncate font-serif text-lg text-foreground">{restaurant}</h4>
          <span className="shrink-0 text-xs text-muted-foreground">Last ordered {orderedOn}</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {items.join(" · ")}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-border pt-3">
          <span className="text-sm font-semibold text-foreground tabular-nums">{fmtIN(total)}</span>
          <button
            type="button"
            onClick={onReorder}
            className="inline-flex items-center gap-1.5 rounded-md border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
          >
            <RefreshIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Reorder in one tap
          </button>
        </div>
      </div>
    );
  }
);

export default ReorderLastMealCard;
