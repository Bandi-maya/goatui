"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineSquareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** First diagonal in centimetres. */
  diagA: number;
  /** Second diagonal in centimetres. */
  diagB: number;
  /** Largest difference in millimetres that counts as square. */
  tolMm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));

/** A frame diagonals row. A box with both diagonals drawn and a line in words (Diagonals 62.4 and 62.7 cm, 3 mm apart, over the 2 mm limit, or within, or equal). The frame turns to the warning token over the limit. Lengths are props from the bench, nothing is advised. */
const MouldlineSquareRow = React.forwardRef<HTMLDivElement, MouldlineSquareRowProps>(({ diagA, diagB, tolMm, className, ...props }, ref) => {
  const d = num(Math.abs(diagA - diagB) * 10);
  const over = d > tolMm;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <svg aria-hidden viewBox="0 0 48 32" className="h-14 w-20 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="42" height="26" rx="2" /><path d="M3 3L45 29M45 3L3 29" strokeDasharray="3 3" /></svg>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Diagonals ${diagA} and ${diagB} cm, ${d === 0 ? "equal" : `${d} mm apart, ${over ? "over" : "within"} the ${tolMm} mm limit`}`}</p>
    </div>
  );
});
MouldlineSquareRow.displayName = "MouldlineSquareRow";

export { MouldlineSquareRow };
