"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchShanksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shanks fitted. */
  fitted: number;
  /** Shanks to fit. */
  shanks: number;
}


/** A shanks row. A shank strip for each shank to fit, solid with a tick for one fitted and an outline for one waiting, and a line in words (Shanks 1 of 3 shanks fitted). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchShanksRow = React.forwardRef<HTMLDivElement, CobblerbenchShanksRowProps>(({fitted, shanks, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(shanks, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < fitted ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < fitted ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 14 Q10 6 18 14" strokeDasharray="3 3" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Shanks ${fitted} of ${shanks} shanks fitted`}</p>
    </div>
  );
});
CobblerbenchShanksRow.displayName = "CobblerbenchShanksRow";

export { CobblerbenchShanksRow };
