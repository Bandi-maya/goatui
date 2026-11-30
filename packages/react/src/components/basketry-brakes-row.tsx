"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryBrakesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Brake entries, each with its count. */
  brakes: BasketryBrake[];
}

export interface BasketryBrake {
  id: string;
  /** Brake type as written, such as Standing. */
  label: string;
  /** Brakes in stock. */
  stock: number;
}

/** A brakes row. A bar for each brake type, drawn across and as long as its count with the name beside it, the largest solid, and a line in words (Brakes 2 types, 3 brakes, most Standing). Counts are props from the bench, display only, nothing is advised. */
const BasketryBrakesRow = React.forwardRef<HTMLDivElement, BasketryBrakesRowProps>(({brakes, className, ...props }, ref) => {
  const total = brakes.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...brakes.map((x) => x.stock));
  const most = brakes.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{brakes.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="w-20 shrink-0 truncate">{x.label}</span><span className={cn("block h-4 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(8, top ? (x.stock / top) * 60 : 8)}%` }} /><span className="ml-auto">{x.stock}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{brakes.length === 0 || !most || total === 0 ? "Brakes none in stock" : `Brakes ${brakes.length} ${brakes.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "brake" : "brakes"}, most ${most.label}`}</p>
    </div>
  );
});
BasketryBrakesRow.displayName = "BasketryBrakesRow";

export { BasketryBrakesRow };
