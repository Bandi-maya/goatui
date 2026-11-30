"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymBelaytestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Belay tests passed. */
  passed: number;
  /** Belay tests taken. */
  taken: number;
}


/** A belay tests row. A cell for each test taken, a tick for passed and a cross for not passed, and a line in words (Belaytest 7 of 9 passed). Counts are props from the desk, display only, nothing is advised. */
const BouldergymBelaytestRow = React.forwardRef<HTMLDivElement, BouldergymBelaytestRowProps>(({ passed, taken, className, ...props }, ref) => {
  const total = Math.min(Math.max(taken, passed), 30);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-6 w-6 items-center justify-center rounded-md border-2 border-foreground", i < passed ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < passed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Belaytest ${passed} of ${taken} passed`}</p>
    </div>
  );
});
BouldergymBelaytestRow.displayName = "BouldergymBelaytestRow";

export { BouldergymBelaytestRow };
