"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DepotAvailabilityRowProps extends Base {
  depot: string;
  /** Units in stock. */
  inStock: number;
}

/** Depot availability row. Says In stock, Low stock or Out of stock with the count. */
export const DepotAvailabilityRow = React.forwardRef<HTMLDivElement, DepotAvailabilityRowProps>(({ depot, inStock, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? depot}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{inStock} {inStock === 1 ? "unit" : "units"}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", inStock === 0 ? "bg-muted" : inStock <= 2 ? "bg-warning/20" : "bg-success/15")}>{inStock === 0 ? "Out of stock" : inStock <= 2 ? "Low stock" : "In stock"}</span>
    </div>
  );
});
DepotAvailabilityRow.displayName = "DepotAvailabilityRow";
