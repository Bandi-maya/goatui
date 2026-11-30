"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseWoodsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wood kinds with the bags of chips in stock. */
  kinds: SmokehouseWood[];
}

export interface SmokehouseWood {
  id: string;
  /** Wood as written, such as Apple. */
  label: string;
  /** Bags in stock. */
  bags: number;
}

/** A smoking woods row. A line for each wood kind with a pill for each bag in stock and the count, the largest solid, and a line in words (Woods 3 kinds, 14 bags, most Apple). Counts are props from the shed, display only, nothing is advised. */
const SmokehouseWoodsRow = React.forwardRef<HTMLDivElement, SmokehouseWoodsRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.bags, 0);
  const top = Math.max(0, ...kinds.map((k) => k.bags));
  const most = kinds.find((k) => k.bags === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground">{kinds.map((k) => (<li key={k.id} className="flex items-center gap-2"><span className="w-14 shrink-0">{k.label}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(k.bags, 10) }, (_, i) => (<span key={i} className={cn("block h-3 w-5 rounded-full border-2 border-foreground", k === most ? "bg-foreground" : "bg-card")} />))}</span><span>{k.bags}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Woods none in stock" : `Woods ${kinds.length} ${kinds.length === 1 ? "kind" : "kinds"}, ${total} ${total === 1 ? "bag" : "bags"}, most ${most.label}`}</p>
    </div>
  );
});
SmokehouseWoodsRow.displayName = "SmokehouseWoodsRow";

export { SmokehouseWoodsRow };
