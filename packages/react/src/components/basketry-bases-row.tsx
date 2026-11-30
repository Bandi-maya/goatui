"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryBasesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Base entries, each with its count. */
  bases: BasketryBase[];
}

export interface BasketryBase {
  id: string;
  /** Base diameter in centimetres. */
  cm: number;
  /** Bases in stock. */
  stock: number;
}

/** A bases row. A woven base circle for each size drawn wider for a wider base with the count and centimetres under it, and a line in words (Bases 3 sizes, 9 bases, widest 30 cm). Counts are props from the bench, display only, nothing is advised. */
const BasketryBasesRow = React.forwardRef<HTMLDivElement, BasketryBasesRowProps>(({bases, className, ...props }, ref) => {
  const total = bases.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...bases.map((x) => x.cm));
  const most = bases.find((x) => x.cm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{bases.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" style={{ width: `${Math.max(16, top ? (x.cm / top) * 36 : 16)}px`, height: `${Math.max(16, top ? (x.cm / top) * 36 : 16)}px` }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 3v18 M3 12h18" fill="none" /></svg><span>{x.stock}</span><span>{x.cm}{" cm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bases.length === 0 || !most || total === 0 ? "Bases none in stock" : `Bases ${bases.length} ${bases.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "base" : "bases"}, widest ${most.cm} cm`}</p>
    </div>
  );
});
BasketryBasesRow.displayName = "BasketryBasesRow";

export { BasketryBasesRow };
