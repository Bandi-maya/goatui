"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankPairsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pairs of species the counter is checking. */
  pairs: FishtankPair[];
}

export interface FishtankPair {
  id: string;
  /** First species as written. */
  a: string;
  /** Second species as written. */
  b: string;
  /** Whether the desk flagged the pair. */
  flagged: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A species pairs row. One line per pair with a tick when the desk marks it fine and a cross when the desk flags it, and a line in words (1 of 3 pairs flagged by the desk, or All 3 pairs marked fine). Flags are props from the desk, nothing is advised. */
const FishtankPairsRow = React.forwardRef<HTMLDivElement, FishtankPairsRowProps>(({ pairs, className, ...props }, ref) => {
  const n = pairs.filter((p) => p.flagged).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", n ? "border-warning" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{pairs.map((p) => (<li key={p.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", p.flagged ? "border-dashed border-warning" : "border-border")}>{p.flagged ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${p.a} with ${p.b}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === 0 ? `All ${plural(pairs.length, "pair")} marked fine` : `${n} of ${plural(pairs.length, "pair")} flagged by the desk`}</p>
    </div>
  );
});
FishtankPairsRow.displayName = "FishtankPairsRow";

export { FishtankPairsRow };
