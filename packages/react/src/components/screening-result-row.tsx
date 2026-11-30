"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ScreeningState = "in-range" | "review";

export interface ScreeningResultRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Test name, for example Blood pressure. */
  test: string;
  /** Result value text, for example 118 over 76. */
  value: string;
  /** Reference range text, for example 90 to 140 over 60 to 90. */
  range: string;
  /** Result state, decided by the drive rules and supplied by the parent. */
  state: ScreeningState;
}

/** A health screening result row. Test, value and reference range, and a state in words (In range, or Outside range, ask the nurse) with a tick or a dash mark and a frame from the success and warning tokens. Not a diagnosis, the nurse reviews each result. */
const ScreeningResultRow = React.forwardRef<HTMLDivElement, ScreeningResultRowProps>(({ test, value, range, state, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-3", state === "in-range" ? "border-success" : "border-warning", className)} {...props}>
    <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-foreground">{test}</p><p className="text-xs text-muted-foreground">Range {range}</p></div>
    <div className="shrink-0 text-right"><p className="text-sm font-bold tabular-nums text-foreground">{value}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "in-range" ? <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>In range</> : <>Outside range, ask the nurse</>}</p></div>
  </div>
));
ScreeningResultRow.displayName = "ScreeningResultRow";

export { ScreeningResultRow };
