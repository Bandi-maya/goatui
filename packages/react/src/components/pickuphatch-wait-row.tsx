"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchWaitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes the person has waited. */
  waited: number;
  /** Minutes the hatch quoted. */
  quotedMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hatch wait row. A bar with a mark at the quoted minutes and the minutes waited filled, and a line in words (Waited 8 of 15 min, 7 left, or Waited 20 min, 5 over the 15 min quote). The frame turns to the warning token past the quote. Minutes are props from the hatch, nothing is advised. */
const PickuphatchWaitRow = React.forwardRef<HTMLDivElement, PickuphatchWaitRowProps>(({ waited, quotedMin, className, ...props }, ref) => {
  const over = waited > quotedMin;
  const span = Math.max(waited, quotedMin, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(waited / span) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(quotedMin / span) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Waited ${waited} min, ${waited - quotedMin} over the ${quotedMin} min quote` : `Waited ${waited} of ${quotedMin} min, ${quotedMin - waited} left`}</p>
    </div>
  );
});
PickuphatchWaitRow.displayName = "PickuphatchWaitRow";

export { PickuphatchWaitRow };
