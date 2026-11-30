"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryBodkinsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bodkin entries, each with its count. */
  bodkins: BasketryBodkin[];
}

export interface BasketryBodkin {
  id: string;
  /** Bodkin type as written, such as Iron. */
  label: string;
  /** Bodkins in stock. */
  stock: number;
}

/** A bodkins row. A tapered bodkin for each type with its count, the most solid, and a line in words (Bodkins 3 types, 6 bodkins, most Iron). Counts are props from the bench, display only, nothing is advised. */
const BasketryBodkinsRow = React.forwardRef<HTMLDivElement, BasketryBodkinsRowProps>(({bodkins, className, ...props }, ref) => {
  const total = bodkins.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...bodkins.map((x) => x.stock));
  const most = bodkins.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{bodkins.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M10 2 L13 6 L10 18 L7 6 Z" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bodkins.length === 0 || !most || total === 0 ? "Bodkins none in stock" : `Bodkins ${bodkins.length} ${bodkins.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "bodkin" : "bodkins"}, most ${most.label}`}</p>
    </div>
  );
});
BasketryBodkinsRow.displayName = "BasketryBodkinsRow";

export { BasketryBodkinsRow };
