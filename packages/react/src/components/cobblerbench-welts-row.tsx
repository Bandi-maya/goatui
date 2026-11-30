"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchWeltsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Welts sewn. */
  sewn: number;
  /** Welts to sew. */
  welts: number;
}


/** A welts row. A welt strip for each welt to sew, solid with a tick for one sewn and an outline for one open, and a line in words (Welts 2 of 5 welts sewn). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchWeltsRow = React.forwardRef<HTMLDivElement, CobblerbenchWeltsRowProps>(({sewn, welts, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(welts, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < sewn ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < sewn ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : <span className="block h-0 w-6 border-t-2 border-dashed border-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Welts ${sewn} of ${welts} welts sewn`}</p>
    </div>
  );
});
CobblerbenchWeltsRow.displayName = "CobblerbenchWeltsRow";

export { CobblerbenchWeltsRow };
