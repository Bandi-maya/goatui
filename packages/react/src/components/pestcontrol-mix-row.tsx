"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolMixRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parts of product in the mix. */
  product: number;
  /** Parts of water in the mix. */
  water: number;
  /** Litres made. */
  litres: number;
}


/** A spray mix row. One bar split into a solid part for the product and an outlined part for the water, a key under it, and a line in words (Mix 1 part product to 49 parts water, 10 L made). Parts and litres are props from the desk, display only, nothing is advised. */
const PestcontrolMixRow = React.forwardRef<HTMLDivElement, PestcontrolMixRowProps>(({ product, water, litres, className, ...props }, ref) => {
  const total = product + water;
  const p = (n: number) => `${n} ${n === 1 ? "part" : "parts"}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-5 overflow-hidden rounded-md border-2 border-foreground">
        <span className="bg-foreground" style={{ width: `${total === 0 ? 0 : Math.max(3, (product / total) * 100)}%` }} />
        <span className="flex-1 border-l-2 border-foreground" />
      </div>
      <div aria-hidden className="mt-1.5 flex gap-4 text-xs font-bold tabular-nums text-foreground">
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-foreground" />{`product ${product}`}</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-card" />{`water ${water}`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Mix ${p(product)} product to ${p(water)} water, ${litres} L made`}</p>
    </div>
  );
});
PestcontrolMixRow.displayName = "PestcontrolMixRow";

export { PestcontrolMixRow };
