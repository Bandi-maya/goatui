"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopFairsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kite fairs listed, soonest first. */
  fairs: KiteshopFair[];
}

export interface KiteshopFair {
  id: string;
  /** Fair name. */
  label: string;
  /** Day as written, such as 14 June. */
  day: string;
}

/** A kite fairs row. A flag line for each listed fair with its name and day, the first one solid, and a line in words (Fairs 3 listed, next Beach Day 14 June). Days are props from the counter, display only, nothing is advised. */
const KiteshopFairsRow = React.forwardRef<HTMLDivElement, KiteshopFairsRowProps>(({ fairs, className, ...props }, ref) => {
  const next = fairs[0];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold text-foreground">{fairs.map((f, i) => (<li key={f.id} className="flex items-center gap-2"><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill={i === 0 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M5 17V3M5 4h10l-3 3.5L15 11H5" /></svg><span className="min-w-0 flex-1 truncate">{f.label}</span><span className="tabular-nums">{f.day}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!next ? "Fairs none listed" : `Fairs ${fairs.length} listed, next ${next.label} ${next.day}`}</p>
    </div>
  );
});
KiteshopFairsRow.displayName = "KiteshopFairsRow";

export { KiteshopFairsRow };
