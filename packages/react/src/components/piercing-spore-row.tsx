"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingSporeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weekly spore test results, oldest first. */
  weeks: PiercingSpore[];
}

export interface PiercingSpore {
  id: string;
  /** Week as written. */
  label: string;
  /** True when the test passed. */
  pass: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A spore tests row. A cell for each week with the label, a tick and the word pass or a cross and the word fail, and a line in words (Spore 6 weeks, 5 passed, 1 failed). Results are props from the desk, display only, nothing is advised. */
const PiercingSporeRow = React.forwardRef<HTMLDivElement, PiercingSporeRowProps>(({ weeks, className, ...props }, ref) => {
  const n = weeks.filter((w) => w.pass).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-1.5">{weeks.map((w) => (<li key={w.id} className={cn("flex flex-col items-center rounded-md border-2 border-foreground px-1 py-1 text-xs font-bold", w.pass ? "bg-foreground text-background" : "border-4 bg-card text-foreground")}><span>{w.label}</span><span className="flex items-center gap-1 font-semibold">{w.pass ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{w.pass ? "pass" : "fail"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{weeks.length === 0 ? "Spore none run" : `Spore ${plural(weeks.length, "week")}, ${n} passed, ${weeks.length - n} failed`}</p>
    </div>
  );
});
PiercingSporeRow.displayName = "PiercingSporeRow";

export { PiercingSporeRow };
