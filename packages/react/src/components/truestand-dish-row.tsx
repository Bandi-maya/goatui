"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandDishRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rim offset from centre in millimetres, below zero for left and above zero for right. */
  offsetMm: number;
  /** Largest offset that counts as centred, in millimetres. */
  limitMm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));

/** A dish row. A track with a centre mark and a mark where the rim sits, and a line in words (Dish 1.2 mm to the right, over the 1 mm limit, or Dish centred within 1 mm). Offsets are props from the stand, nothing is advised. */
const TruestandDishRow = React.forwardRef<HTMLDivElement, TruestandDishRowProps>(({ offsetMm, limitMm, className, ...props }, ref) => {
  const over = Math.abs(offsetMm) > limitMm;
  const span = Math.max(Math.abs(offsetMm), limitMm, 0.5) * 2;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full"><span className="absolute inset-y-1 left-0 right-0 rounded-md border-2 border-foreground bg-card" /><span className="absolute top-0 h-4 w-0.5 bg-foreground" style={{ left: "50%" }} /><span className="absolute top-0 h-4 w-2 rounded-md border-2 border-foreground bg-foreground" style={{ left: `calc(${50 + (offsetMm / span) * 80}% - 0.25rem)` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{offsetMm === 0 ? `Dish centred within ${limitMm} mm` : `Dish ${num(Math.abs(offsetMm))} mm to the ${offsetMm < 0 ? "left" : "right"}, ${over ? "over" : "within"} the ${limitMm} mm limit`}</p>
    </div>
  );
});
TruestandDishRow.displayName = "TruestandDishRow";

export { TruestandDishRow };
