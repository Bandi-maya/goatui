"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseDibbersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dibber entries, each with its count. */
  dibbers: GlasshouseDibber[];
}

export interface GlasshouseDibber {
  id: string;
  /** Dibber type as written, such as Ash. */
  label: string;
  /** Dibbers in stock. */
  stock: number;
}

/** A dibbers row. A dibber for each type with its count, the most drawn heaviest, and a line in words (Dibbers 3 types, 6 dibbers, most Ash). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseDibbersRow = React.forwardRef<HTMLDivElement, GlasshouseDibbersRowProps>(({dibbers, className, ...props }, ref) => {
  const total = dibbers.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...dibbers.map((x) => x.stock));
  const most = dibbers.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{dibbers.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={x === most ? 3 : 2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 3.5 h10 M10 3.5 V16" /><path d="M10 16 l-1.8 3 M10 16 l1.8 3" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{dibbers.length === 0 || !most || total === 0 ? "Dibbers none in stock" : `Dibbers ${dibbers.length} ${dibbers.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "dibber" : "dibbers"}, most ${most.label}`}</p>
    </div>
  );
});
GlasshouseDibbersRow.displayName = "GlasshouseDibbersRow";

export { GlasshouseDibbersRow };
