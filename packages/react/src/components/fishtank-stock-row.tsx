"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankStockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fish in the tank. */
  fish: number;
  /** Litres of the tank. */
  litres: number;
  /** Litres the desk sets for each fish. */
  litresPerFish: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A tank stocking row. A bar filled to the litres set for the fish against the tank and a line in words (6 fish, 112 L, 8 L a fish, 48 L used, 64 L free, or 16 fish, 112 L, 8 L a fish, 128 L used, 16 L over). The frame turns to the warning token when over. Counts are props from the desk, nothing is advised. */
const FishtankStockRow = React.forwardRef<HTMLDivElement, FishtankStockRowProps>(({ fish, litres, litresPerFish, className, ...props }, ref) => {
  const used = fish * litresPerFish;
  const over = used > litres;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${Math.min(100, (used / Math.max(litres, 1)) * 100)}%` }} />{over ? <span className="absolute -inset-y-1 right-0 w-0.5 bg-foreground" /> : null}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${plural(fish, "fish").replace("fishs", "fish")}, ${litres} L, ${litresPerFish} L a fish, ${used} L used, ${over ? `${used - litres} L over` : `${litres - used} L free`}`}</p>
    </div>
  );
});
FishtankStockRow.displayName = "FishtankStockRow";

export { FishtankStockRow };
