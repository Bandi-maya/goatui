"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothSelftestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Unit self-checks with whether each passed. */
  checks: PhotoboothCheck[];
}

export interface PhotoboothCheck {
  id: string;
  /** Check as written. */
  label: string;
  /** True when the check passed. */
  pass: boolean;
}

/** A unit self-test row. A line for each check with a tick and the word pass or a cross and the word fail, and a line in words (Selftest 4 of 5 passed). Results are props from the desk, nothing is advised. */
const PhotoboothSelftestRow = React.forwardRef<HTMLDivElement, PhotoboothSelftestRowProps>(({ checks, className, ...props }, ref) => {
  const n = checks.filter((c) => c.pass).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{checks.map((c) => (<li key={c.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", c.pass ? "bg-foreground text-background" : "border-4 bg-card")}>{c.pass ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</span><span className="flex-1">{c.label}</span><span className="font-semibold">{c.pass ? "pass" : "fail"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{checks.length === 0 ? "Selftest none run" : `Selftest ${n} of ${checks.length} passed`}</p>
    </div>
  );
});
PhotoboothSelftestRow.displayName = "PhotoboothSelftestRow";

export { PhotoboothSelftestRow };
