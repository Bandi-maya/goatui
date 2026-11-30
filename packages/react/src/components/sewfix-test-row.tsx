"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixTestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Test seams the bench sewed. */
  seams: SewfixSeam[];
}

export interface SewfixSeam {
  id: string;
  /** Seam as written. */
  label: string;
  /** Whether the seam passed. */
  passed: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A test seam row. One line per seam with a tick when it passed and a cross when it failed, and a line in words (1 of 3 test seams failed, or All 3 test seams passed). Results are props from the bench, nothing is advised. */
const SewfixTestRow = React.forwardRef<HTMLDivElement, SewfixTestRowProps>(({ seams, className, ...props }, ref) => {
  const n = seams.filter((s) => !s.passed).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", n ? "border-destructive" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{seams.map((s) => (<li key={s.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", s.passed ? "border-border" : "border-dashed border-destructive")}>{s.passed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`${s.label}, ${s.passed ? "passed" : "failed"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === 0 ? `All ${plural(seams.length, "test seam")} passed` : `${n} of ${plural(seams.length, "test seam")} failed`}</p>
    </div>
  );
});
SewfixTestRow.displayName = "SewfixTestRow";

export { SewfixTestRow };
