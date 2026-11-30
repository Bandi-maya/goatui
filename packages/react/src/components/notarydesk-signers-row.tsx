"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskSignersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Signers waiting. */
  waiting: number;
  /** Minutes the desk lists for each signer. */
  minEach: number;
}


/** A signers waiting row. A numbered tile for each signer in line, up to eight, and a line in words (Signers 3 waiting, 6 min at 2 min each, or No signers waiting). The minutes are the signers waiting times the minutes each. Counts are props from the desk, nothing is advised. */
const NotarydeskSignersRow = React.forwardRef<HTMLDivElement, NotarydeskSignersRowProps>(({ waiting, minEach, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(waiting, 8) }, (_, i) => (<span key={i} className="inline-flex h-7 w-7 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold text-foreground">{i + 1}</span>))}{waiting > 8 ? <span className="inline-flex h-7 items-center rounded-md border-2 border-dashed border-foreground px-1 text-xs font-bold text-foreground">{`+${waiting - 8}`}</span> : <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border-2 border-dashed border-border" />}</div>
    <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{waiting === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{waiting === 0 ? "No signers waiting" : `Signers ${waiting} waiting, ${waiting * minEach} min at ${minEach} min each`}</p>
  </div>
));
NotarydeskSignersRow.displayName = "NotarydeskSignersRow";

export { NotarydeskSignersRow };
