"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateAlignmentsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Alignments checked. */
  checked: number;
  /** Alignments to check. */
  alignments: number;
}


/** An alignments row. A register mark for each alignment to check, solid with a tick for one checked and an outline mark for one waiting, and a line in words (Alignments 2 of 6 alignments checked). Counts are props from the bench, display only, nothing is advised. */
const BookplateAlignmentsRow = React.forwardRef<HTMLDivElement, BookplateAlignmentsRowProps>(({checked, alignments, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(alignments, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < checked ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < checked ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="5" /><path d="M10 2v3.5 M10 14.5v3.5 M2 10h3.5 M14.5 10h3.5" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Alignments ${checked} of ${alignments} alignments checked`}</p>
    </div>
  );
});
BookplateAlignmentsRow.displayName = "BookplateAlignmentsRow";

export { BookplateAlignmentsRow };
