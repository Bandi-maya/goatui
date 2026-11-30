"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomStiltsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stilts in use. */
  inUse: number;
  /** Stilts in the set. */
  total: number;
}


/** A stilts row. A small triangle for each stilt up to thirty, solid when in use and dashed when spare, and a line in words (Stilts 18 of 24 in use, 6 spare). Counts are props from the desk, nothing is advised. */
const KilnroomStiltsRow = React.forwardRef<HTMLDivElement, KilnroomStiltsRowProps>(({ inUse, total, className, ...props }, ref) => {
  const u = Math.min(inUse, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1 text-foreground">{Array.from({ length: Math.min(total, 30) }, (_, i) => (<svg key={i} viewBox="0 0 16 16" className="h-4 w-4" fill={i < u ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeDasharray={i < u ? undefined : "2.5 2"}><path d="M8 2l6 12H2z" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Stilts ${u} of ${total} in use, ${total - u} spare`}</p>
    </div>
  );
});
KilnroomStiltsRow.displayName = "KilnroomStiltsRow";

export { KilnroomStiltsRow };
