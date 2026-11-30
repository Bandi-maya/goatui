"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardCratesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Crates packed for the order. */
  packed: number;
  /** Crates the order needs. */
  needed: number;
}


/** An order crates row. A crate shape for each crate up to ten, a lid line and a tick when packed and dashed when still to pack, and a line in words (Crates 3 of 5 packed, 2 to pack, or Crates all 5 packed). Counts are props from the desk, nothing is advised. */
const SalvageyardCratesRow = React.forwardRef<HTMLDivElement, SalvageyardCratesRowProps>(({ packed, needed, className, ...props }, ref) => {
  const p = Math.min(packed, needed);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(needed, 10) }, (_, i) => (<svg key={i} viewBox="0 0 28 24" className="h-8 w-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray={i < p ? undefined : "3 2.5"}><rect x="3" y="4" width="22" height="17" rx="2" /><path d="M3 9h22" />{i < p ? <path d="M9 15l3 3 7-6" strokeLinecap="round" /> : null}</svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{p >= needed ? `Crates all ${needed} packed` : `Crates ${p} of ${needed} packed, ${needed - p} to pack`}</p>
    </div>
  );
});
SalvageyardCratesRow.displayName = "SalvageyardCratesRow";

export { SalvageyardCratesRow };
