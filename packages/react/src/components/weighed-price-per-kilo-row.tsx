"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WeighedPricePerKiloRowProps extends Base {
  produce: string;
  /** Price for one kilo. */
  pricePerKilo: number;
  /** Weighed amount in kilos. */
  weightKg: number;
  /** Currency symbol. Defaults to "$". */
  currency?: string;
}

/** Weighed price row. Shows the price per kilo, the weight and the price for that weight. */
export const WeighedPricePerKiloRow = React.forwardRef<HTMLDivElement, WeighedPricePerKiloRowProps>(({ produce, pricePerKilo, weightKg, currency = "$", className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? produce}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{currency}{pricePerKilo.toFixed(2)} per kilo · {weightKg.toFixed(2)} kg</p>
      </div>
      <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{currency}{(pricePerKilo * weightKg).toFixed(2)}</span>
    </div>
  );
});
WeighedPricePerKiloRow.displayName = "WeighedPricePerKiloRow";
