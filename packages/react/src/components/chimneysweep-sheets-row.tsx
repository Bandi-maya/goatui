"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepSheetsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dust sheets laid. */
  laid: number;
  /** Dust sheets in the van. */
  sheets: number;
}


/** A dust sheets row. A folded sheet for each sheet in the van, solid with a tick for one laid and an outline for one folded, and a line in words (Sheets 3 of 4 sheets laid). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepSheetsRow = React.forwardRef<HTMLDivElement, ChimneysweepSheetsRowProps>(({ laid, sheets, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(sheets, 24) }, (_, i) => (<li key={i} className={cn("flex h-8 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < laid ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < laid ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : <span className="block h-0.5 w-6 bg-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sheets ${laid} of ${sheets} sheets laid`}</p>
    </div>
  );
});
ChimneysweepSheetsRow.displayName = "ChimneysweepSheetsRow";

export { ChimneysweepSheetsRow };
