"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryCasesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Display cases with whether each is dressed. */
  cases: SaddleryCase[];
}

export interface SaddleryCase {
  id: string;
  /** Case as written, such as Window. */
  label: string;
  /** True when the case is dressed. */
  dressed: boolean;
}

/** A display cases row. A case for each one with a tick and the word dressed or an empty frame and the word empty, and a line in words (Cases 2 of 4 dressed). States are props from the counter, display only, nothing is advised. */
const SaddleryCasesRow = React.forwardRef<HTMLDivElement, SaddleryCasesRowProps>(({ cases, className, ...props }, ref) => {
  const n = cases.filter((c) => c.dressed).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-2 text-xs font-bold text-foreground">{cases.map((c) => (<li key={c.id} className={cn("flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-2", c.dressed ? "bg-foreground text-background" : "bg-card")}><span className="shrink-0">{c.dressed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}</span><span className="flex flex-col"><span>{c.label}</span><span className="text-[10px] font-semibold">{c.dressed ? "dressed" : "empty"}</span></span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{cases.length === 0 ? "Cases none listed" : `Cases ${n} of ${cases.length} dressed`}</p>
    </div>
  );
});
SaddleryCasesRow.displayName = "SaddleryCasesRow";

export { SaddleryCasesRow };
