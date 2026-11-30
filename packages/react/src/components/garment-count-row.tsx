"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarmentCount {
  name: string;
  count: number;
}

export interface GarmentCountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Order or bag name. */
  order: string;
  /** Item counts by garment type. */
  items: GarmentCount[];
}

/** A garment item count row. The order, each garment type with its count as a list, and the total in words (12 items). Display only, counts come from the parent. */
const GarmentCountRow = React.forwardRef<HTMLDivElement, GarmentCountRowProps>(({ order, items, className, ...props }, ref) => {
  const total = items.reduce((a, i) => a + i.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{order}</p><p role="status" className="text-xs font-semibold text-foreground">{total} {total === 1 ? "item" : "items"}</p></div>
      <dl className="mt-1.5 grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 text-xs">{items.map((i) => <React.Fragment key={i.name}><dt className="text-muted-foreground">{i.name}</dt><dd className="text-right font-semibold text-foreground">{i.count}</dd></React.Fragment>)}</dl>
    </div>
  );
});
GarmentCountRow.displayName = "GarmentCountRow";

export { GarmentCountRow };
