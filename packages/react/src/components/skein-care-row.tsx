"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinCareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Washing the label states. */
  wash: "machine" | "hand" | "dry-clean";
  /** True when the label allows tumble drying. */
  tumbleDry: boolean;
}

const WASH = { machine: "Machine wash", hand: "Hand wash", "dry-clean": "Dry clean only" } as const;

/** A care label row. Two cells, one for the washing in words (Machine wash, Hand wash, Dry clean only) and one for tumble drying with a tick or a cross, and a line joining them (Hand wash, do not tumble dry). The label is read from props, nothing is advised. */
const SkeinCareRow = React.forwardRef<HTMLDivElement, SkeinCareRowProps>(({ wash, tumbleDry, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div className="flex gap-2">
      <span className="flex-1 rounded-md border-2 border-foreground px-2 py-1 text-xs font-semibold text-foreground">{WASH[wash]}</span>
      <span className={cn("inline-flex flex-1 items-center gap-1 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", tumbleDry ? "border-foreground" : "border-dashed border-border")}>{tumbleDry ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{tumbleDry ? "Tumble dry" : "No tumble dry"}</span>
    </div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{WASH[wash]}, {tumbleDry ? "tumble dry allowed" : "do not tumble dry"}</p>
  </div>
));
SkeinCareRow.displayName = "SkeinCareRow";

export { SkeinCareRow };
