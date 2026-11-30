"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerOrdersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Orders packed. */
  packed: number;
  /** Orders to pack. */
  total: number;
}


/** A packed orders row. A box shape for each order up to twelve with a lid line, solid when packed and dashed when open, and a line in words (Orders 7 of 10 packed). Counts are props from the desk, nothing is advised. */
const CandlemakerOrdersRow = React.forwardRef<HTMLDivElement, CandlemakerOrdersRowProps>(({ packed, total, className, ...props }, ref) => {
  const p = Math.min(packed, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(total, 12) }, (_, i) => (<svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill={i < p ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < p ? undefined : "3 2.5"}><path d="M3 8h18v12H3z" /><path d="M3 8l2-4h14l2 4" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{p >= total ? `Orders all ${total} packed` : `Orders ${p} of ${total} packed`}</p>
    </div>
  );
});
CandlemakerOrdersRow.displayName = "CandlemakerOrdersRow";

export { CandlemakerOrdersRow };
