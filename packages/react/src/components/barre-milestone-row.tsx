"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreMilestoneRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Classes the member has attended. */
  classes: number;
  /** Class count of the milestone, for example 100. */
  milestone: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const cls = (n: number) => `${n} ${n === 1 ? "class" : "classes"}`;
const ord = (n: number) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10 > 3 ? 0 : n % 10]}`;

/** A class milestone row. A bar for the classes attended against the milestone and the state in words (87 classes, 13 to the 100th class, 100th class reached, 112 classes, 100th class passed). The frame turns to the success token once reached. Counts are props from the member record, nothing is awarded. */
const BarreMilestoneRow = React.forwardRef<HTMLDivElement, BarreMilestoneRowProps>(({ classes, milestone, className, ...props }, ref) => {
  const d = milestone - classes;
  const text = d > 0 ? `${cls(classes)}, ${d} to the ${ord(milestone)} class` : d === 0 ? `${ord(milestone)} class reached` : `${cls(classes)}, ${ord(milestone)} class passed`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d <= 0 ? "success" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Classes attended" aria-valuemin={0} aria-valuemax={milestone} aria-valuenow={Math.min(classes, milestone)} className="h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${Math.min(100, (classes / Math.max(milestone, 1)) * 100)}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d <= 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{text}</p>
    </div>
  );
});
BarreMilestoneRow.displayName = "BarreMilestoneRow";

export { BarreMilestoneRow };
