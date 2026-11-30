"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmCupsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tasting cups poured. */
  poured: number;
  /** Tasting cups set out. */
  cups: number;
}


/** A tasting cups row. Tally marks in fives for the cups poured, and a line in words (Cups 7 poured, 5 left, or Cups none left). Counts are props from the desk, nothing is advised. */
const FungifarmCupsRow = React.forwardRef<HTMLDivElement, FungifarmCupsRowProps>(({ poured, cups, className, ...props }, ref) => {
  const p = Math.min(poured, cups);
  const groups = Math.ceil(p / 5);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-3 text-foreground">{Array.from({ length: groups }, (_, g) => { const n = Math.min(5, p - g * 5); return (<svg key={g} viewBox="0 0 30 24" className="h-7 w-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">{Array.from({ length: Math.min(n, 4) }, (_, i) => (<path key={i} d={`M${5 + i * 6} 3v18`} />))}{n === 5 ? <path d="M2 19L26 5" /> : null}</svg>); })}{p === 0 ? <span className="text-xs font-semibold">none poured</span> : null}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{p >= cups ? "Cups none left" : `Cups ${p} poured, ${cups - p} left`}</p>
    </div>
  );
});
FungifarmCupsRow.displayName = "FungifarmCupsRow";

export { FungifarmCupsRow };
