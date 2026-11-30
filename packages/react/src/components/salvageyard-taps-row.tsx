"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardTapsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tap and fitting pairs. */
  pairs: SalvageyardPair[];
}

export interface SalvageyardPair {
  id: string;
  /** Pair as written. */
  label: string;
  /** Whether both halves match. */
  matched: boolean;
}

/** A tap pairs row. One line for each pair with the name and matched with a tick or odd with a cross, and a line in words (Taps 5 of 6 pairs matched, 1 odd). States are props from the desk, nothing is advised. */
const SalvageyardTapsRow = React.forwardRef<HTMLDivElement, SalvageyardTapsRowProps>(({ pairs, className, ...props }, ref) => {
  const n = pairs.filter((p) => p.matched).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{pairs.map((p) => (<li key={p.id} className={cn("flex items-center justify-between gap-2 border-b-2 px-1 py-1 text-xs font-semibold text-foreground last:border-b-0", "border-border")}><span>{p.label}</span><span className="inline-flex items-center gap-1">{p.matched ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{p.matched ? "matched" : "odd"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Taps ${n} of ${pairs.length} pairs matched, ${pairs.length - n} odd`}</p>
    </div>
  );
});
SalvageyardTapsRow.displayName = "SalvageyardTapsRow";

export { SalvageyardTapsRow };
