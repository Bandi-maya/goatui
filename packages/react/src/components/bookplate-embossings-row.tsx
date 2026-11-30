"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateEmbossingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sheets embossed. */
  embossed: number;
  /** Sheets to emboss. */
  sheets: number;
}


/** An embossings row. A raised round mark for each sheet to emboss, solid with a tick for one embossed and an outline mark for one waiting, and a line in words (Embossings 4 of 12 sheets embossed). Counts are props from the bench, display only, nothing is advised. */
const BookplateEmbossingsRow = React.forwardRef<HTMLDivElement, BookplateEmbossingsRowProps>(({embossed, sheets, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(sheets, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < embossed ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < embossed ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="6" /><circle cx="10" cy="10" r="2.5" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Embossings ${embossed} of ${sheets} sheets embossed`}</p>
    </div>
  );
});
BookplateEmbossingsRow.displayName = "BookplateEmbossingsRow";

export { BookplateEmbossingsRow };
