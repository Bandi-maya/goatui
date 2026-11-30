"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SizeOption {
  label: string;
  stock: "in" | "low" | "out";
}

/** Grid of apparel sizes with per-size stock state. */
export interface SizeSelectorGridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  sizes?: SizeOption[];
  defaultSelected?: string;
  onSelect?: (label: string) => void;
}

export const SizeSelectorGrid = React.forwardRef<HTMLDivElement, SizeSelectorGridProps>(
  function SizeSelectorGrid(
    {
      className,
      sizes = [
        { label: "XS", stock: "out" },
        { label: "S", stock: "in" },
        { label: "M", stock: "in" },
        { label: "L", stock: "low" },
        { label: "XL", stock: "in" },
        { label: "XXL", stock: "out" },
      ],
      defaultSelected = "M",
      onSelect,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState(defaultSelected);
    const lowCount = sizes.filter((s) => s.stock === "low").length;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-serif text-lg text-foreground">Select size</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {lowCount > 0 ? `${lowCount} running low` : "All stocked"}
          </p>
        </div>
        <div role="radiogroup" aria-label="Size" className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {sizes.map((size) => {
            const active = selected === size.label;
            const out = size.stock === "out";
            return (
              <button
                key={size.label}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={out}
                onClick={() => {
                  setSelected(size.label);
                  onSelect?.(size.label);
                }}
                className={cn(
                  "relative rounded-md border px-2 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-transparent text-foreground hover:border-primary/50",
                  out && "cursor-not-allowed text-muted-foreground line-through opacity-50 hover:border-border"
                )}
              >
                {size.label}
                {size.stock === "low" && !out ? (
                  <span
                    className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-warning"
                    aria-label="Low stock"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          {selected} selected. Crossed-out sizes are sold out; an amber dot means only a few left.
        </p>
      </div>
    );
  }
);

export default SizeSelectorGrid;
