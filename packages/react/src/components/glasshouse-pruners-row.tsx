"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshousePrunersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pruner entries, each with its count. */
  pruners: GlasshousePruner[];
}

export interface GlasshousePruner {
  id: string;
  /** Pruner type as written, such as Bypass. */
  label: string;
  /** Pruners in stock. */
  stock: number;
}

/** A pruners row. A pruner for each type with its count, the most drawn heaviest, and a line in words (Pruners 3 types, 6 pruners, most Bypass). Counts are props from the bench, display only, nothing is advised. */
const GlasshousePrunersRow = React.forwardRef<HTMLDivElement, GlasshousePrunersRowProps>(({pruners, className, ...props }, ref) => {
  const total = pruners.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...pruners.map((x) => x.stock));
  const most = pruners.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{pruners.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={x === most ? 3 : 2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 3 L11 10 M15 3 L9 10 M11 10 L15.5 17.5 M9 10 L4.5 17.5" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{pruners.length === 0 || !most || total === 0 ? "Pruners none in stock" : `Pruners ${pruners.length} ${pruners.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "pruner" : "pruners"}, most ${most.label}`}</p>
    </div>
  );
});
GlasshousePrunersRow.displayName = "GlasshousePrunersRow";

export { GlasshousePrunersRow };
