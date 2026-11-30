"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Supply {
  label: string;
  count: number;
}

/** Estimated packing supplies for the home size, with an order action. */
export interface PackingSuppliesRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOrder"> {
  homeSizeLabel?: string;
  supplies?: Supply[];
  estimateLabel?: string;
  onOrder?: () => void;
}

export const PackingSuppliesRow = React.forwardRef<HTMLDivElement, PackingSuppliesRowProps>(
  function PackingSuppliesRow(
    {
      className,
      homeSizeLabel = "2 BHK",
      supplies = [
        { label: "boxes", count: 28 },
        { label: "tape rolls", count: 4 },
        { label: "bubble wrap (m)", count: 12 },
      ],
      estimateLabel = "Rs 1,450",
      onOrder,
      ...props
    },
    ref
  ) {
    const [ordered, setOrdered] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Packing supplies for a {homeSizeLabel}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {supplies.map((s) => (
            <span key={s.label} className="rounded-full border border-border px-2.5 py-1 text-xs text-foreground tabular-nums">
              {s.count} {s.label}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-2">
          <p className="text-xs text-muted-foreground">
            Estimate <span className="font-medium text-foreground tabular-nums">{estimateLabel}</span>, delivered in 2 days
          </p>
          <button
            type="button"
            disabled={ordered}
            onClick={() => {
              setOrdered(true);
              onOrder?.();
            }}
            className="ml-auto shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-40"
          >
            {ordered ? "Ordered" : "Order kit"}
          </button>
        </div>
      </div>
    );
  }
);

export default PackingSuppliesRow;
