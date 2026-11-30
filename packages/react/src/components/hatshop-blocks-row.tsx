"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopBlocksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hat blocks in use. */
  inUse: number;
  /** Hat blocks in the shop. */
  total: number;
}


/** A hat blocks row. A dome shape for each block up to sixteen, solid when in use and dashed when free, and a line in words (Blocks 6 of 12 in use, 6 free). Counts are props from the desk, nothing is advised. */
const HatshopBlocksRow = React.forwardRef<HTMLDivElement, HatshopBlocksRowProps>(({ inUse, total, className, ...props }, ref) => {
  const u = Math.min(inUse, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(total, 16) }, (_, i) => (<svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill={i < u ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < u ? undefined : "3 2.5"}><path d="M4 18a8 9 0 0 1 16 0z" /><path d="M2 20h20" strokeLinecap="round" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Blocks ${u} of ${total} in use, ${total - u} free`}</p>
    </div>
  );
});
HatshopBlocksRow.displayName = "HatshopBlocksRow";

export { HatshopBlocksRow };
