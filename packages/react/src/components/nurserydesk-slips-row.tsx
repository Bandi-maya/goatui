"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskSlipsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Note slips handed out. */
  handed: number;
  /** Note slips written for the day. */
  written: number;
}


/** A day note slips row. A slip shape for each slip up to twelve with a folded corner, solid when handed out and dashed when still at the desk, and a line in words (Slips 6 of 8 handed out, 2 left, or All 8 slips handed out). Counts are props from the desk, nothing is advised. */
const NurserydeskSlipsRow = React.forwardRef<HTMLDivElement, NurserydeskSlipsRowProps>(({ handed, written, className, ...props }, ref) => {
  const h = Math.min(handed, written);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(written, 12) }, (_, i) => (<span key={i} className={cn("flex h-7 w-5 flex-col justify-center gap-1 rounded-md rounded-tr-xl border-2 border-foreground px-0.5", i < h ? "bg-foreground" : "border-dashed bg-card")}><span className={cn("h-0.5", i < h ? "bg-card" : "bg-foreground")} /><span className={cn("h-0.5", i < h ? "bg-card" : "bg-foreground")} /></span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{h >= written ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{h >= written ? `All ${written} slips handed out` : `Slips ${h} of ${written} handed out, ${written - h} left`}</p>
    </div>
  );
});
NurserydeskSlipsRow.displayName = "NurserydeskSlipsRow";

export { NurserydeskSlipsRow };
