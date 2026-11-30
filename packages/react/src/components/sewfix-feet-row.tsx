"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixFeetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Presser feet in the kit. */
  have: number;
  /** Presser feet the bench lists for the kit. */
  listed: number;
}


/** A presser foot kit row. One cell per listed foot, filled with a tick for each foot in the kit and a dashed cross for each missing one, and a line in words (Feet 4 of 6 in the kit, 2 missing, or All 6 feet in the kit). Counts are props from the bench, nothing is advised. */
const SewfixFeetRow = React.forwardRef<HTMLDivElement, SewfixFeetRowProps>(({ have, listed, className, ...props }, ref) => {
  const h = Math.min(have, listed);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", h < listed ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: listed }, (_, i) => (<span key={i} className={cn("flex h-6 flex-1 items-center justify-center rounded-md border-2 text-foreground", i < h ? "border-foreground bg-muted" : "border-dashed border-warning bg-card")}>{i < h ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{h >= listed ? `All ${listed} feet in the kit` : `Feet ${h} of ${listed} in the kit, ${listed - h} missing`}</p>
    </div>
  );
});
SewfixFeetRow.displayName = "SewfixFeetRow";

export { SewfixFeetRow };
