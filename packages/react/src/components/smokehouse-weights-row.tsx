"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseWeightsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Products with the kilograms in the batch. */
  products: SmokehouseWeight[];
}

export interface SmokehouseWeight {
  id: string;
  /** Product as written, such as Salmon. */
  label: string;
  /** Kilograms in the batch. */
  kg: number;
}

/** A batch weights row. A square for each product sized to its kilograms with the weight in it, the heaviest solid, and a line in words (Weights 3 products, 42 kg, heaviest Salmon). Weights are props from the scale, display only, nothing is advised. */
const SmokehouseWeightsRow = React.forwardRef<HTMLDivElement, SmokehouseWeightsRowProps>(({ products, className, ...props }, ref) => {
  const total = products.reduce((a, p) => a + p.kg, 0);
  const top = Math.max(0, ...products.map((p) => p.kg));
  const heaviest = products.find((p) => p.kg === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{products.map((p) => (<li key={p.id} className="flex flex-col items-center gap-1"><span className={cn("flex items-center justify-center rounded-md border-2 border-foreground", p === heaviest ? "bg-foreground text-background" : "bg-card")} style={{ width: `${Math.max(28, top ? (p.kg / top) * 56 : 28)}px`, height: `${Math.max(28, top ? (p.kg / top) * 56 : 28)}px` }}>{p.kg}</span><span>{p.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{products.length === 0 || !heaviest || total === 0 ? "Weights none listed" : `Weights ${products.length} ${products.length === 1 ? "product" : "products"}, ${total} kg, heaviest ${heaviest.label}`}</p>
    </div>
  );
});
SmokehouseWeightsRow.displayName = "SmokehouseWeightsRow";

export { SmokehouseWeightsRow };
