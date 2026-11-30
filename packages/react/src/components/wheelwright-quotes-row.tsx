"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightQuotesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Quotes sent. */
  sent: number;
  /** Quotes asked for. */
  requested: number;
}


/** A quotes row. An envelope for each quote asked for, solid with a tick for one sent and an outline for one to write, and a line in words (Quotes 4 of 6 sent). Counts are props from the desk, display only, nothing is advised. */
const WheelwrightQuotesRow = React.forwardRef<HTMLDivElement, WheelwrightQuotesRowProps>(({ sent, requested, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2">{Array.from({ length: Math.min(requested, 10) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-md border-2 border-foreground", i < sent ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < sent ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 12" className="h-3 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M1 1l9 6 9-6" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Quotes ${sent} of ${requested} sent`}</p>
    </div>
  );
});
WheelwrightQuotesRow.displayName = "WheelwrightQuotesRow";

export { WheelwrightQuotesRow };
