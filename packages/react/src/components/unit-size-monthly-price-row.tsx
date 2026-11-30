"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface UnitSizeMonthlyPriceRowProps extends Base {
  /** Unit size text, for example "5 sq m". */
  unitSize: string;
  /** Monthly price text, for example "$89". */
  monthlyPrice: string;
  /** Extra detail, for example "2.0 m x 2.5 m". */
  dimensions?: string;
}

/** Unit size and monthly price row. */
export const UnitSizeMonthlyPriceRow = React.forwardRef<HTMLDivElement, UnitSizeMonthlyPriceRowProps>(({ unitSize, monthlyPrice, dimensions, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? unitSize}</p>
        {dimensions && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{dimensions}</p>}
      </div>
      <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{monthlyPrice} a month</span>
    </div>
  );
});
UnitSizeMonthlyPriceRow.displayName = "UnitSizeMonthlyPriceRow";
