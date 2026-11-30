"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixHealthRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Battery health the test reports, in percent. */
  healthPct: number;
  /** Percent the shop lists as its service mark. */
  markPct: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A battery health row. A bar for the reported health with a mark at the service mark, and the state in words (Battery health 78%, below the 80% mark, or at the mark, or above the mark). The frame turns to the warning token below the mark. Readings and the mark are props from the test, nothing is advised. */
const ScreenfixHealthRow = React.forwardRef<HTMLDivElement, ScreenfixHealthRowProps>(({ healthPct, markPct, className, ...props }, ref) => {
  const low = healthPct < markPct;
  const p = (v: number) => `${Math.min(100, Math.max(0, v))}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[low ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Battery health" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, healthPct)} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: p(healthPct) }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: p(markPct) }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{low ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Battery health ${healthPct}%, ${low ? "below" : healthPct === markPct ? "at" : "above"} the ${markPct}% mark`}</p>
    </div>
  );
});
ScreenfixHealthRow.displayName = "ScreenfixHealthRow";

export { ScreenfixHealthRow };
