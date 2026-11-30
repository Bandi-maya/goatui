"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PackOption {
  id: string;
  label: string;
  priceLabel: string;
  unitLabel: string;
  bestValue?: boolean;
}

/** Pack-size picker that shows the per-unit cost so the maths is done for the shopper. */
export interface PricePerUnitRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  options?: PackOption[];
  defaultSelected?: string;
  onSelect?: (id: string) => void;
}

export const PricePerUnitRow = React.forwardRef<HTMLDivElement, PricePerUnitRowProps>(
  function PricePerUnitRow(
    {
      className,
      options = [
        { id: "250g", label: "250 g", priceLabel: "Rs 320", unitLabel: "Rs 128 / 100 g" },
        { id: "500g", label: "500 g", priceLabel: "Rs 590", unitLabel: "Rs 118 / 100 g" },
        { id: "1kg", label: "1 kg", priceLabel: "Rs 1,050", unitLabel: "Rs 105 / 100 g", bestValue: true },
      ],
      defaultSelected = "1kg",
      onSelect,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState(defaultSelected);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Pick a pack size</p>
        <div role="radiogroup" aria-label="Pack size" className="mt-3 space-y-2">
          {options.map((opt) => {
            const active = selected === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setSelected(opt.id);
                  onSelect?.(opt.id);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left transition-colors",
                  active ? "border-primary bg-primary/10" : "border-border bg-transparent hover:border-primary/50"
                )}
              >
                <span
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 rounded-full border-2",
                    active ? "border-primary bg-primary" : "border-border bg-transparent"
                  )}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-foreground tabular-nums">{opt.label}</span>
                  <span className="block text-xs text-muted-foreground tabular-nums">{opt.unitLabel}</span>
                </span>
                {opt.bestValue ? (
                  <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                    Best value
                  </span>
                ) : null}
                <span className="shrink-0 text-sm font-medium text-foreground tabular-nums">{opt.priceLabel}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          Unit price drops as the pack grows; the green tag is the cheapest per 100 g.
        </p>
      </div>
    );
  }
);

export default PricePerUnitRow;
