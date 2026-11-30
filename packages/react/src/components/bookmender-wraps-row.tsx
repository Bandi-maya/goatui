"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderWrapsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Books wrapped. */
  wrapped: number;
  /** Books mended. */
  mended: number;
}


/** A wrapped books row. A parcel with a band for each mended book, solid with a tick for one wrapped and an outline for one bare, and a line in words (Wraps 6 of 9 wrapped). Counts are props from the bench, display only, nothing is advised. */
const BookmenderWrapsRow = React.forwardRef<HTMLDivElement, BookmenderWrapsRowProps>(({ wrapped, mended, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(mended, 20) }, (_, i) => (<li key={i} className={cn("relative flex h-8 w-8 items-center justify-center rounded-md border-2 border-foreground", i < wrapped ? "bg-foreground text-background" : "bg-card")}>{i < wrapped ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : <span className="block h-full w-0.5 bg-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Wraps ${wrapped} of ${mended} wrapped`}</p>
    </div>
  );
});
BookmenderWrapsRow.displayName = "BookmenderWrapsRow";

export { BookmenderWrapsRow };
