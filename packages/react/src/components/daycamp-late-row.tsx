"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampLateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes past the closing time at pickup. */
  lateMin: number;
  /** Minutes in one late block. */
  blockMin: number;
  /** Fee for one late block. */
  fee: number;
  /** Currency symbol. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A late pickup fee row. One mark per late block, and a line in words (On time, or Pickup 25 min late, 2 blocks of 15 min, fee $10.00). The fee is the blocks times the block fee. Times and fee are props from the desk, nothing is charged. */
const DaycampLateRow = React.forwardRef<HTMLDivElement, DaycampLateRowProps>(({ lateMin, blockMin, fee, currency = "$", className, ...props }, ref) => {
  const late = lateMin > 0;
  const blocks = late ? Math.ceil(lateMin / blockMin) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[late ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{late ? Array.from({ length: blocks }, (_, i) => (<span key={i} className="h-4 w-8 rounded-md border-2 border-foreground bg-foreground" />)) : <span className="h-4 w-8 rounded-md border-2 border-dashed border-foreground bg-card" />}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{late ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{late ? `Pickup ${lateMin} min late, ${plural(blocks, "block")} of ${blockMin} min, fee ${money(blocks * fee, currency)}` : "On time"}</p>
    </div>
  );
});
DaycampLateRow.displayName = "DaycampLateRow";

export { DaycampLateRow };
