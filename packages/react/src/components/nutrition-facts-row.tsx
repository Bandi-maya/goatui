"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Macro {
  id: string;
  label: string;
  value: string;
}

const DEFAULT_MACROS: Macro[] = [
  { id: "protein", label: "Protein", value: "18g" },
  { id: "carbs", label: "Carbs", value: "42g" },
  { id: "fat", label: "Fat", value: "14g" },
  { id: "fiber", label: "Fiber", value: "6g" },
];

/** Calories + macros strip for a dish. */
export interface NutritionFactsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  dish?: string;
  calories?: number;
  macros?: Macro[];
}

export const NutritionFactsRow = React.forwardRef<HTMLDivElement, NutritionFactsRowProps>(
  function NutritionFactsRow(
    { className, dish = "Paneer tikka masala", calories = 480, macros = DEFAULT_MACROS, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-sm font-semibold text-foreground">{dish}</p>
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary tabular-nums">
            {calories} kcal
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5">
          {macros.map((m) => (
            <div key={m.id} className="rounded-md border border-border px-1.5 py-1.5 text-center">
              <p className="text-sm font-semibold text-foreground tabular-nums">{m.value}</p>
              <p className="text-[10px] text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

export default NutritionFactsRow;
