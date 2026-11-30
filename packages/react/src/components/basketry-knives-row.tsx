"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryKnivesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Knife entries, each with its count. */
  knives: BasketryKnife[];
}

export interface BasketryKnife {
  id: string;
  /** Knife type as written, such as Picking. */
  label: string;
  /** Knives in stock. */
  stock: number;
}

/** A knives row. A knife for each type with its count, the most drawn heaviest, and a line in words (Knives 3 types, 5 knives, most Picking). Counts are props from the bench, display only, nothing is advised. */
const BasketryKnivesRow = React.forwardRef<HTMLDivElement, BasketryKnivesRowProps>(({knives, className, ...props }, ref) => {
  const total = knives.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...knives.map((x) => x.stock));
  const most = knives.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{knives.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={x === most ? 3 : 2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 16 L12 8" /><path d="M12 8 L17 3 L13 7" /><path d="M12 8 L13 7" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{knives.length === 0 || !most || total === 0 ? "Knives none in stock" : `Knives ${knives.length} ${knives.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "knife" : "knives"}, most ${most.label}`}</p>
    </div>
  );
});
BasketryKnivesRow.displayName = "BasketryKnivesRow";

export { BasketryKnivesRow };
