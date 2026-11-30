"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerMouldsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Moulds in use. */
  inUse: number;
  /** Moulds in the workshop. */
  total: number;
}


/** A candle moulds row. A taper shape for each mould up to sixteen, solid when in use and dashed when free, and a line in words (Moulds 5 of 8 in use, 3 free). Counts are props from the desk, nothing is advised. */
const CandlemakerMouldsRow = React.forwardRef<HTMLDivElement, CandlemakerMouldsRowProps>(({ inUse, total, className, ...props }, ref) => {
  const u = Math.min(inUse, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(total, 16) }, (_, i) => (<svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill={i < u ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < u ? undefined : "3 2.5"}><path d="M6 21l3-16h6l3 16z" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Moulds ${u} of ${total} in use, ${total - u} free`}</p>
    </div>
  );
});
CandlemakerMouldsRow.displayName = "CandlemakerMouldsRow";

export { CandlemakerMouldsRow };
