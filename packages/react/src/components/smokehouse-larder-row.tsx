"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseLarderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Products with the pieces in store. */
  products: SmokehouseProduct[];
}

export interface SmokehouseProduct {
  id: string;
  /** Product as written, such as Ham. */
  label: string;
  /** Pieces in store. */
  pieces: number;
}

/** A larder row. A hanging line for each product with a piece hung for each one in store and the name under it, the largest solid, and a line in words (Larder 3 products, 18 pieces, most Ham). Counts are props from the shed, display only, nothing is advised. */
const SmokehouseLarderRow = React.forwardRef<HTMLDivElement, SmokehouseLarderRowProps>(({ products, className, ...props }, ref) => {
  const total = products.reduce((a, p) => a + p.pieces, 0);
  const top = Math.max(0, ...products.map((p) => p.pieces));
  const most = products.find((p) => p.pieces === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{products.map((p) => (<li key={p.id} className="flex flex-col items-center"><span className="flex items-start gap-1">{Array.from({ length: Math.min(p.pieces, 6) }, (_, i) => (<span key={i} className="flex flex-col items-center"><span className="block h-3 w-0.5 bg-foreground" /><span className={cn("block h-6 w-3 rounded-full border-2 border-foreground", p === most ? "bg-foreground" : "bg-card")} /></span>))}</span><span className="mt-1">{p.pieces}</span><span>{p.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{products.length === 0 || !most || total === 0 ? "Larder none in store" : `Larder ${products.length} ${products.length === 1 ? "product" : "products"}, ${total} ${total === 1 ? "piece" : "pieces"}, most ${most.label}`}</p>
    </div>
  );
});
SmokehouseLarderRow.displayName = "SmokehouseLarderRow";

export { SmokehouseLarderRow };
