"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchGlovesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gloves entries, each with its count. */
  sizes: PharmacyhatchGlove[];
}

export interface PharmacyhatchGlove {
  id: string;
  /** Glove size as written, such as M. */
  label: string;
  /** Boxes in stock. */
  boxes: number;
}

/** A gloves row. A glove mark for each size with its box count, the largest solid, and a line in words (Gloves 3 sizes, 9 boxes, most M). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchGlovesRow = React.forwardRef<HTMLDivElement, PharmacyhatchGlovesRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, x) => a + x.boxes, 0);
  const top = Math.max(0, ...sizes.map((x) => x.boxes));
  const most = sizes.find((x) => x.boxes === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{sizes.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 24" className="h-7 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M6 22v-7L3 11l2-1.5 2.5 2.5V5a1.4 1.4 0 012.8 0v5V3.5a1.4 1.4 0 012.8 0V10V5a1.4 1.4 0 012.8 0v10l-2 7z" /></svg><span>{x.boxes}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 || !most || total === 0 ? "Gloves none in stock" : `Gloves ${sizes.length} ${sizes.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "box" : "boxes"}, most ${most.label}`}</p>
    </div>
  );
});
PharmacyhatchGlovesRow.displayName = "PharmacyhatchGlovesRow";

export { PharmacyhatchGlovesRow };
