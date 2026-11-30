"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateQuoinsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Quoin entries, each with its count. */
  quoins: BookplateQuoin[];
}

export interface BookplateQuoin {
  id: string;
  /** Quoin width in millimetres. */
  mm: number;
  /** Quoins in stock. */
  stock: number;
}

/** A quoins row. A wedge for each size drawn wider for a wider quoin with the millimetres and count under it, and a line in words (Quoins 3 sizes, 12 quoins, widest 18 mm). Counts are props from the bench, display only, nothing is advised. */
const BookplateQuoinsRow = React.forwardRef<HTMLDivElement, BookplateQuoinsRowProps>(({quoins, className, ...props }, ref) => {
  const total = quoins.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...quoins.map((x) => x.mm));
  const most = quoins.find((x) => x.mm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{quoins.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" preserveAspectRatio="none" style={{ width: `${Math.max(16, top ? (x.mm / top) * 36 : 16)}px`, height: "18px" }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 21 H21 V7 Z" /></svg><span>{x.stock}</span><span>{x.mm}{" mm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{quoins.length === 0 || !most || total === 0 ? "Quoins none in stock" : `Quoins ${quoins.length} ${quoins.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "quoin" : "quoins"}, widest ${most.mm} mm`}</p>
    </div>
  );
});
BookplateQuoinsRow.displayName = "BookplateQuoinsRow";

export { BookplateQuoinsRow };
