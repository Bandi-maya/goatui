"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryTreesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tree widths with the saddles in stock for each. */
  widths: SaddleryWidth[];
}

export interface SaddleryWidth {
  id: string;
  /** Width as written, such as Medium. */
  label: string;
  /** Saddles in stock. */
  count: number;
}

/** A tree widths row. A line for each width with a square for each saddle in stock and the count, and a line in words (Trees 3 widths, 14 saddles, widest stock Medium). Counts are props from the counter, display only, nothing is advised. */
const SaddleryTreesRow = React.forwardRef<HTMLDivElement, SaddleryTreesRowProps>(({ widths, className, ...props }, ref) => {
  const total = widths.reduce((a, w) => a + w.count, 0);
  const top = Math.max(0, ...widths.map((w) => w.count));
  const most = widths.find((w) => w.count === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{widths.map((w) => (<li key={w.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-16 shrink-0">{w.label}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(w.count, 12) }, (_, i) => (<span key={i} className="block h-3 w-3 rounded-sm border-2 border-foreground bg-foreground" />))}</span><span className="shrink-0">{w.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{widths.length === 0 || !most || total === 0 ? "Trees none in stock" : `Trees ${widths.length} ${widths.length === 1 ? "width" : "widths"}, ${total} ${total === 1 ? "saddle" : "saddles"}, most stock ${most.label}`}</p>
    </div>
  );
});
SaddleryTreesRow.displayName = "SaddleryTreesRow";

export { SaddleryTreesRow };
