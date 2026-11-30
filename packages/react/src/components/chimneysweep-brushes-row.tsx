"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepBrushesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Brushes entries, each with its count. */
  heads: ChimneysweepBrush[];
}

export interface ChimneysweepBrush {
  id: string;
  /** Brush head width in millimetres. */
  mm: number;
  /** Heads in stock. */
  heads: number;
}

/** A brushes row. A bristle head for each size drawn wider for a bigger size with the millimetres and count under it, and a line in words (Brushes 3 sizes, 9 heads, widest 300 mm). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepBrushesRow = React.forwardRef<HTMLDivElement, ChimneysweepBrushesRowProps>(({ heads, className, ...props }, ref) => {
  const total = heads.reduce((a, x) => a + x.heads, 0);
  const top = Math.max(0, ...heads.map((x) => x.mm));
  const most = heads.find((x) => x.mm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{heads.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" style={{ width: `${Math.max(14, top ? (x.mm / top) * 32 : 14)}px`, height: `${Math.max(14, top ? (x.mm / top) * 32 : 14)}px` }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M12 3v8M4 11h16l-2 10H6z" /></svg><span>{x.heads}</span><span>{x.mm}{" mm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{heads.length === 0 || !most || total === 0 ? "Brushes none in stock" : `Brushes ${heads.length} ${heads.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "head" : "heads"}, widest ${most.mm} mm`}</p>
    </div>
  );
});
ChimneysweepBrushesRow.displayName = "ChimneysweepBrushesRow";

export { ChimneysweepBrushesRow };
