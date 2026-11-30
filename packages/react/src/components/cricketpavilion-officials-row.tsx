"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionOfficialsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Umpires and scorers for the match. */
  officials: CricketpavilionOfficial[];
}

export interface CricketpavilionOfficial {
  id: string;
  /** Name as written. */
  label: string;
  /** Role as written. */
  role: string;
  /** Whether the person is at the ground. */
  here: boolean;
}

/** A match officials row. One line for each person with the name, the role and in with a tick or due with a ring, and a line in words (Officials 3 of 4 in). States are props from the desk, display only. */
const CricketpavilionOfficialsRow = React.forwardRef<HTMLDivElement, CricketpavilionOfficialsRowProps>(({ officials, className, ...props }, ref) => {
  const n = officials.filter((o) => o.here).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{officials.map((o) => (<li key={o.id} className={cn("flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", o.here ? "border-foreground" : "border-dashed border-border")}><span className="flex-1">{o.label}</span><span>{o.role}</span><span className="inline-flex items-center gap-1">{o.here ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{o.here ? "in" : "due"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Officials ${n} of ${officials.length} in`}</p>
    </div>
  );
});
CricketpavilionOfficialsRow.displayName = "CricketpavilionOfficialsRow";

export { CricketpavilionOfficialsRow };
