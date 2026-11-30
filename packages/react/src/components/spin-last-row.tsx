"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinLastRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Last wash start as written, for example 21:00. */
  lastStart: string;
  /** Closing time as written. */
  closes: string;
  /** Minutes until the last wash start, from the shop. Zero or less once passed. */
  minutesToLast: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A last wash row. The last wash start and the closing time, and the state in words (Last wash in 40 min, Last wash is now, Last wash has passed) with a tick or a cross. The frame turns to the warning token inside 15 minutes and the destructive token once passed. The minutes are a prop from the shop's clock. */
const SpinLastRow = React.forwardRef<HTMLDivElement, SpinLastRowProps>(({ lastStart, closes, minutesToLast, className, ...props }, ref) => {
  const passed = minutesToLast < 0;
  const soon = !passed && minutesToLast <= 15;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[passed ? "destructive" : soon ? "warning" : "plain"], className)} {...props}>
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground"><span>Last wash {lastStart}</span><span>Closes {closes}</span></div>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-foreground">{passed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{passed ? "Last wash has passed" : minutesToLast === 0 ? "Last wash is now" : `Last wash in ${minutesToLast} min`}</p>
    </div>
  );
});
SpinLastRow.displayName = "SpinLastRow";

export { SpinLastRow };
