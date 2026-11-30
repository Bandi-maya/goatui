"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PartialShipmentSplitRowProps extends Base {
  /** Items shipped so far. */
  shipped: number;
  /** Items in the order. */
  total: number;
}

/** Partial shipment row. Says N of M items shipped or All shipped. */
export const PartialShipmentSplitRow = React.forwardRef<HTMLDivElement, PartialShipmentSplitRowProps>(({ shipped, total, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-sm font-semibold tabular-nums text-foreground">{label ?? (shipped >= total ? "All shipped" : `${shipped} of ${total} items shipped`)}</p>
      <div role="progressbar" aria-label="Items shipped" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(shipped, total)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", shipped >= total ? "bg-success" : "bg-primary")} style={{ width: `${total > 0 ? Math.min(100, Math.round((shipped / total) * 100)) : 0}%` }} /></div>
      {shipped < total && <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{total - shipped} still to ship</p>}
    </div>
  );
});
PartialShipmentSplitRow.displayName = "PartialShipmentSplitRow";
