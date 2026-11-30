"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskWitnessRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Witnesses present. */
  present: number;
  /** Witnesses the document asks for. */
  required: number;
}


/** A witnesses present row. One square for each witness asked for, ticked when present and dashed when not, and a line in words (Witnesses 1 of 2 present, or All 2 witnesses present). Counts are props from the desk, nothing is advised. */
const NotarydeskWitnessRow = React.forwardRef<HTMLDivElement, NotarydeskWitnessRowProps>(({ present, required, className, ...props }, ref) => {
  const p = Math.min(present, required);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-2">{Array.from({ length: required }, (_, i) => (<span key={i} className={cn("inline-flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground text-foreground", i < p ? "bg-card" : "border-dashed bg-card")}>{i < p ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{p >= required ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{p >= required ? `All ${required} witnesses present` : `Witnesses ${p} of ${required} present`}</p>
    </div>
  );
});
NotarydeskWitnessRow.displayName = "NotarydeskWitnessRow";

export { NotarydeskWitnessRow };
