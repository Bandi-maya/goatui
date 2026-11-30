"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseCanesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cane entries, each with its count. */
  canes: GlasshouseCane[];
}

export interface GlasshouseCane {
  id: string;
  /** Cane length in centimetres. */
  cm: number;
  /** Canes in stock. */
  stock: number;
}

/** A canes row. A cane for each length drawn taller for a longer cane with the count under it, and a line in words (Canes 3 lengths, 14 canes, longest 180 cm). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseCanesRow = React.forwardRef<HTMLDivElement, GlasshouseCanesRowProps>(({canes, className, ...props }, ref) => {
  const total = canes.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...canes.map((x) => x.cm));
  const most = canes.find((x) => x.cm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{canes.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" preserveAspectRatio="none" style={{ width: "12px", height: `${Math.max(16, top ? (x.cm / top) * 44 : 16)}px` }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="8" y="2" width="8" height="20" rx="3" />{x === most ? null : <path d="M8 9 h8 M8 16 h8" fill="none" />}</svg><span>{x.stock}</span><span>{x.cm}{" cm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{canes.length === 0 || !most || total === 0 ? "Canes none in stock" : `Canes ${canes.length} ${canes.length === 1 ? "length" : "lengths"}, ${total} ${total === 1 ? "cane" : "canes"}, longest ${most.cm} cm`}</p>
    </div>
  );
});
GlasshouseCanesRow.displayName = "GlasshouseCanesRow";

export { GlasshouseCanesRow };
