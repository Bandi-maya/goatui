"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchBucklesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Buckle entries, each with its count. */
  buckles: CobblerbenchBuckle[];
}

export interface CobblerbenchBuckle {
  id: string;
  /** Buckle width in millimetres. */
  mm: number;
  /** Buckles in stock. */
  stock: number;
}

/** A buckles row. A buckle for each size drawn wider for a wider buckle with the millimetres and count under it, and a line in words (Buckles 3 sizes, 14 buckles, widest 25 mm). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchBucklesRow = React.forwardRef<HTMLDivElement, CobblerbenchBucklesRowProps>(({buckles, className, ...props }, ref) => {
  const total = buckles.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...buckles.map((x) => x.mm));
  const most = buckles.find((x) => x.mm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{buckles.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" preserveAspectRatio="none" style={{ width: `${Math.max(16, top ? (x.mm / top) * 36 : 16)}px`, height: "18px" }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 7h18v10H3zM12 7v10" /></svg><span>{x.stock}</span><span>{x.mm}{" mm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{buckles.length === 0 || !most || total === 0 ? "Buckles none in stock" : `Buckles ${buckles.length} ${buckles.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "buckle" : "buckles"}, widest ${most.mm} mm`}</p>
    </div>
  );
});
CobblerbenchBucklesRow.displayName = "CobblerbenchBucklesRow";

export { CobblerbenchBucklesRow };
