"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderPapersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Papers with the count in stock. */
  weights: BookmenderPaper[];
}

export interface BookmenderPaper {
  id: string;
  /** Paper weight in grams per square metre. */
  gsm: number;
  /** Sheets in stock. */
  sheets: number;
}

/** A repair papers row. A stack of sheets for each paper weight, thicker for heavier paper, with the weight and count beside it, and a line in words (Papers 3 weights, 60 sheets, heaviest 120 gsm). Counts are props from the bench, display only, nothing is advised. */
const BookmenderPapersRow = React.forwardRef<HTMLDivElement, BookmenderPapersRowProps>(({ weights, className, ...props }, ref) => {
  const total = weights.reduce((a, x) => a + x.sheets, 0);
  const top = Math.max(0, ...weights.map((x) => x.gsm));
  const most = weights.find((x) => x.gsm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground">{weights.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="block w-12 shrink-0 rounded-sm border-2 border-foreground bg-card" style={{ height: `${Math.max(6, Math.min(24, x.gsm / 6))}px` }} /><span>{x.gsm} gsm</span><span className="ml-auto">x{x.sheets}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{weights.length === 0 || !most || total === 0 ? "Papers none in stock" : `Papers ${weights.length} ${weights.length === 1 ? "weight" : "weights"}, ${total} ${total === 1 ? "sheet" : "sheets"}, heaviest ${most.gsm} gsm`}</p>
    </div>
  );
});
BookmenderPapersRow.displayName = "BookmenderPapersRow";

export { BookmenderPapersRow };
