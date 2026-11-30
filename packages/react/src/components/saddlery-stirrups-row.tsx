"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryStirrupsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stirrup types with the pairs in stock. */
  types: SaddleryStirrup[];
}

export interface SaddleryStirrup {
  id: string;
  /** Type as written, such as Safety. */
  label: string;
  /** Pairs in stock. */
  pairs: number;
}

/** A stirrup pairs row. A line for each type with a pair of rings for each pair in stock and the count, and a line in words (Stirrups 3 types, 11 pairs, most Safety). Counts are props from the counter, display only, nothing is advised. */
const SaddleryStirrupsRow = React.forwardRef<HTMLDivElement, SaddleryStirrupsRowProps>(({ types, className, ...props }, ref) => {
  const total = types.reduce((a, t) => a + t.pairs, 0);
  const top = Math.max(0, ...types.map((t) => t.pairs));
  const most = types.find((t) => t.pairs === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{types.map((t) => (<li key={t.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-16 shrink-0">{t.label}</span><span className="flex flex-1 flex-wrap gap-1.5">{Array.from({ length: Math.min(t.pairs, 8) }, (_, i) => (<span key={i} className="flex gap-0.5"><span className="block h-4 w-3 rounded-full border-2 border-foreground" /><span className="block h-4 w-3 rounded-full border-2 border-foreground" /></span>))}</span><span className="shrink-0">{t.pairs}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{types.length === 0 || !most || total === 0 ? "Stirrups none in stock" : `Stirrups ${types.length} ${types.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "pair" : "pairs"}, most ${most.label}`}</p>
    </div>
  );
});
SaddleryStirrupsRow.displayName = "SaddleryStirrupsRow";

export { SaddleryStirrupsRow };
