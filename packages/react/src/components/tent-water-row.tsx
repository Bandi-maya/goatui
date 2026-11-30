"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentWaterRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Litres the carriers hold. */
  carriedLitres: number;
  /** Litres the trip lists. */
  listedLitres: number;
}

const num = (n: number) => Number(n.toFixed(1));
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A water carry row. A bar for the litres carried against the litres the trip lists, with a mark at the listed amount, and the state in words (10 L carried, 8 L listed, 2 L spare, or 6 L carried, 8 L listed, 2 L short). The frame turns to the warning token when short. Litres are props from the desk, nothing is advised. */
const TentWaterRow = React.forwardRef<HTMLDivElement, TentWaterRowProps>(({ carriedLitres, listedLitres, className, ...props }, ref) => {
  const diff = carriedLitres - listedLitres;
  const short = diff < 0;
  const top = Math.max(carriedLitres, listedLitres);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[short ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Water carried" aria-valuemin={0} aria-valuemax={top} aria-valuenow={carriedLitres} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${top > 0 ? (carriedLitres / top) * 100 : 0}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${top > 0 ? (listedLitres / top) * 100 : 0}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{short ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${num(carriedLitres)} L carried, ${num(listedLitres)} L listed, ${num(Math.abs(diff))} L ${short ? "short" : "spare"}`}</p>
    </div>
  );
});
TentWaterRow.displayName = "TentWaterRow";

export { TentWaterRow };
