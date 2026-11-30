"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours the artist estimates for the piece. */
  estimateH: number;
  /** Hours in the booked block. */
  blockH: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A session hours row. One cell per hour, solid for the hours estimated, with a dashed outline for hours past the booked block, and the result in words (Estimate 4 h, block 3 h, 1 h over, or 2 h spare, or fits the block). The frame turns to the warning token when over. Hours are props from the artist, nothing is advised. */
const InkdeskHoursRow = React.forwardRef<HTMLDivElement, InkdeskHoursRowProps>(({ estimateH, blockH, className, ...props }, ref) => {
  const cells = Math.max(1, Math.ceil(Math.max(estimateH, blockH)));
  const d = Number((blockH - estimateH).toFixed(1));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: cells }, (_, i) => <span key={i} className={cn("h-4 flex-1 rounded-md border-2", i + 1 > blockH ? "border-dashed border-foreground" : "border-foreground", i < Math.ceil(estimateH) ? "bg-foreground" : "bg-card")} />)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Estimate ${estimateH} h, block ${blockH} h, ${d < 0 ? `${-d} h over` : d === 0 ? "fits the block" : `${d} h spare`}`}</p>
    </div>
  );
});
InkdeskHoursRow.displayName = "InkdeskHoursRow";

export { InkdeskHoursRow };
