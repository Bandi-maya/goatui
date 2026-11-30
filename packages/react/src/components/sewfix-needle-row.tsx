"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixNeedleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours sewn since the needle was changed. */
  hours: number;
  /** Hours the bench lists for one needle. */
  limitHours: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A needle hours row. One cell per listed hour filled for each hour sewn, with a dashed cell for each hour past the limit, and a line in words (Needle 6 h of 8 h, 2 h left, or Needle 9 h, 1 h over the 8 h limit). The frame turns to the warning token past the limit. Hours are props from the bench, nothing is advised. */
const SewfixNeedleRow = React.forwardRef<HTMLDivElement, SewfixNeedleRowProps>(({ hours, limitHours, className, ...props }, ref) => {
  const over = hours > limitHours;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: Math.max(hours, limitHours) }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < hours && i < limitHours ? "bg-foreground" : "bg-card", i >= limitHours && "border-dashed")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Needle ${hours} h, ${hours - limitHours} h over the ${limitHours} h limit` : `Needle ${hours} h of ${limitHours} h, ${limitHours - hours} h left`}</p>
    </div>
  );
});
SewfixNeedleRow.displayName = "SewfixNeedleRow";

export { SewfixNeedleRow };
