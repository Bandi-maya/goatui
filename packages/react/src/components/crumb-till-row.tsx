"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbTillCount {
  id: string;
  /** Coin or note as written, for example 1 dollar coin. */
  label: string;
  /** Value of one piece. */
  value: number;
  /** Pieces counted. */
  count: number;
}

export interface CrumbTillRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Counts for each coin and note. */
  counts: CrumbTillCount[];
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A till count row. Each coin or note with the pieces counted and the amount (1 dollar coin, 12 pieces, $12.00), and a line with the total in the till (Till holds $86.50, 41 pieces). Counts are props, nothing is reconciled or advised. */
const CrumbTillRow = React.forwardRef<HTMLDivElement, CrumbTillRowProps>(({ counts, currency = "$", className, ...props }, ref) => {
  const total = counts.reduce((a, c) => a + c.value * c.count, 0);
  const pieces = counts.reduce((a, c) => a + c.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {counts.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-2 border-b-2 border-dashed border-border pb-1 text-xs text-foreground"><span><span className="text-sm font-semibold">{c.label}</span>, {c.count} {c.count === 1 ? "piece" : "pieces"}</span><span className="font-semibold">{money(c.value * c.count, currency)}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">Till holds {money(total, currency)}, {pieces} {pieces === 1 ? "piece" : "pieces"}</p>
    </div>
  );
});
CrumbTillRow.displayName = "CrumbTillRow";

export { CrumbTillRow };
