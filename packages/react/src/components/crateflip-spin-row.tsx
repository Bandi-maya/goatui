"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipSpinRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tracks that played clean. */
  clean: number;
  /** Tracks on the test play. */
  total: number;
}


/** A test play row. One cell per track, filled when it played clean and dashed with a cross when it skipped, and a line in words (Test play 8 of 10 tracks clean, 2 skipped, or Test play all 10 tracks clean). Counts are props from the counter, nothing is advised. */
const CrateflipSpinRow = React.forwardRef<HTMLDivElement, CrateflipSpinRowProps>(({ clean, total, className, ...props }, ref) => {
  const c = Math.min(Math.max(clean, 0), total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: total }, (_, i) => (<span key={i} className={cn("flex h-6 flex-1 items-center justify-center rounded-md border-2 border-foreground", i < c ? "bg-foreground text-card" : "border-dashed bg-card text-foreground")}>{i < c ? null : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{c === total ? `Test play all ${total} tracks clean` : `Test play ${c} of ${total} tracks clean, ${total - c} skipped`}</p>
    </div>
  );
});
CrateflipSpinRow.displayName = "CrateflipSpinRow";

export { CrateflipSpinRow };
