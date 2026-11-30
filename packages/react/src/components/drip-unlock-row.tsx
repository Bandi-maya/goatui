"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DripUnlockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Module name. */
  module: string;
  /** Unlock date text, for example Mon 18 Mar. */
  unlockOn: string;
  /** Days until it unlocks. Zero or less means it is open. */
  daysUntil: number;
}

/** A drip schedule row. A lock or open lock icon, the module, the date, and the state in words: Unlocked, Unlocks tomorrow, or Unlocks in N days. Locked rows have a dashed border. */
const DripUnlockRow = React.forwardRef<HTMLDivElement, DripUnlockRowProps>(({ module, unlockOn, daysUntil, className, ...props }, ref) => {
  const open = daysUntil <= 0;
  const word = open ? "Unlocked" : daysUntil === 1 ? "Unlocks tomorrow" : `Unlocks in ${daysUntil} days`;
  return (
    <div ref={ref} className={cn("flex items-center gap-3 rounded-md border-2 px-3 py-2.5", open ? "border-border bg-card" : "border-dashed border-foreground", className)} {...props}>
      <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="9" width="12" height="8" rx="1.5" /><path d={open ? "M7 9V6a3 3 0 015.6-1.5" : "M7 9V6a3 3 0 016 0v3"} /></svg>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{module}</p>
        <p className="text-xs text-muted-foreground">{unlockOn}</p>
      </div>
      <span className="shrink-0 text-xs font-semibold text-foreground">{word}</span>
    </div>
  );
});
DripUnlockRow.displayName = "DripUnlockRow";

export { DripUnlockRow };
