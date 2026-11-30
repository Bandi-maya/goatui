"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopVasesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Height ranges with the vases in stock. */
  heights: PotteryshopVaseRange[];
}

export interface PotteryshopVaseRange {
  id: string;
  /** Range as written, such as 20 to 30 cm. */
  label: string;
  /** Vases in stock. */
  vases: number;
}

/** A vases by height row. A column shaped like a vase for each height range, as tall as its count with the count in it and the range under it, and a line in words (Vases 3 ranges, 14 vases, most 20 to 30 cm). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopVasesRow = React.forwardRef<HTMLDivElement, PotteryshopVasesRowProps>(({ heights, className, ...props }, ref) => {
  const total = heights.reduce((a, h) => a + h.vases, 0);
  const top = Math.max(0, ...heights.map((h) => h.vases));
  const most = heights.find((h) => h.vases === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums">{heights.map((h) => (<li key={h.id} className="flex flex-1 flex-col items-center gap-1 text-foreground"><span className={cn("flex w-10 items-start justify-center rounded-t-full rounded-b-md border-2 border-foreground pt-2", h === most ? "bg-foreground text-background" : "bg-card")} style={{ height: `${top === 0 ? 24 : 24 + (h.vases / top) * 40}px` }}>{h.vases}</span><span className="text-center">{h.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{heights.length === 0 || !most || total === 0 ? "Vases none in stock" : `Vases ${heights.length} ${heights.length === 1 ? "range" : "ranges"}, ${total} ${total === 1 ? "vase" : "vases"}, most ${most.label}`}</p>
    </div>
  );
});
PotteryshopVasesRow.displayName = "PotteryshopVasesRow";

export { PotteryshopVasesRow };
