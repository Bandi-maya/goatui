"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseClochesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cloche entries, each with its count. */
  cloches: GlasshouseCloche[];
}

export interface GlasshouseCloche {
  id: string;
  /** Cloche type as written, such as Bell. */
  label: string;
  /** Cloches in stock. */
  stock: number;
}

/** A cloches row. A cloche for each type with its count, the most solid, and a line in words (Cloches 3 types, 9 cloches, most Bell). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseClochesRow = React.forwardRef<HTMLDivElement, GlasshouseClochesRowProps>(({cloches, className, ...props }, ref) => {
  const total = cloches.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...cloches.map((x) => x.stock));
  const most = cloches.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{cloches.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M3 16 V9 A6 6 0 0 1 15 9 V16 Z" /><circle cx="9" cy="2" r="1.4" fill={x === most ? "currentColor" : "none"} /><path d="M1.5 16 h15" fill="none" strokeLinecap="round" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{cloches.length === 0 || !most || total === 0 ? "Cloches none in stock" : `Cloches ${cloches.length} ${cloches.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "cloche" : "cloches"}, most ${most.label}`}</p>
    </div>
  );
});
GlasshouseClochesRow.displayName = "GlasshouseClochesRow";

export { GlasshouseClochesRow };
