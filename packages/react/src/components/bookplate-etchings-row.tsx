"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateEtchingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Plates etched. */
  etched: number;
  /** Plates to etch. */
  plates: number;
}


/** An etchings row. A plate square with a needle line for each plate to etch, solid with a tick for one etched and an outline plate for one waiting, and a line in words (Etchings 1 of 3 plates etched). Counts are props from the bench, display only, nothing is advised. */
const BookplateEtchingsRow = React.forwardRef<HTMLDivElement, BookplateEtchingsRowProps>(({etched, plates, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(plates, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < etched ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < etched ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="3.5" width="13" height="13" rx="1.5" /><path d="M6.5 13.5 L13.5 6.5" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Etchings ${etched} of ${plates} plates etched`}</p>
    </div>
  );
});
BookplateEtchingsRow.displayName = "BookplateEtchingsRow";

export { BookplateEtchingsRow };
