"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolTrapsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Traps checked so far. */
  checked: number;
  /** Traps set on the site. */
  set: number;
}


/** A traps row. A small trap tray for each one set, solid with a tick when checked and an outline when not, and a line in words (Traps 9 of 12 checked). Counts are props from the desk, nothing is advised. */
const PestcontrolTrapsRow = React.forwardRef<HTMLDivElement, PestcontrolTrapsRowProps>(({ checked, set, className, ...props }, ref) => {
  const n = Math.min(checked, set);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(set, 30) }, (_, i) => (<span key={i} className={cn("flex h-5 w-8 items-center justify-center rounded-md border-2 border-foreground", i < n ? "bg-foreground text-background" : "bg-card")}>{i < n ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{set > 0 && n >= set ? `Traps all ${set} checked` : `Traps ${n} of ${set} checked`}</p>
    </div>
  );
});
PestcontrolTrapsRow.displayName = "PestcontrolTrapsRow";

export { PestcontrolTrapsRow };
