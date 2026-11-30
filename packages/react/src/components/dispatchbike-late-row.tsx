"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeLateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes each finished job ran past its promise, below zero when early. */
  over: number[];
}


/** A late jobs row. One mark per finished job, a dashed box and a cross when it ran past the promise, and a line in words (1 of 4 late, worst 6 min, or All 4 on time). Minutes are props from the desk, nothing is scored. */
const DispatchbikeLateRow = React.forwardRef<HTMLDivElement, DispatchbikeLateRowProps>(({ over, className, ...props }, ref) => {
  const late = over.filter((o) => o > 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{over.map((o, i) => (<span key={i} className={cn("flex h-8 flex-1 items-center justify-center rounded-md border-2 border-foreground text-foreground", o > 0 ? "border-dashed bg-card" : "bg-muted")}>{o > 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{late.length === 0 ? `All ${over.length} on time` : `${late.length} of ${over.length} late, worst ${Math.max(...late)} min`}</p>
    </div>
  );
});
DispatchbikeLateRow.displayName = "DispatchbikeLateRow";

export { DispatchbikeLateRow };
