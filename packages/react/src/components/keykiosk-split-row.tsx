"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskSplitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Key jobs today. */
  keys: number;
  /** Shoe jobs today. */
  shoes: number;
}


/** A work split row. One bar split in two, solid for key jobs and dashed for shoe jobs, each with its word and count, and a line in words (Split keys 12, shoes 8, 60% keys). Counts are props from the desk, nothing is advised. */
const KeykioskSplitRow = React.forwardRef<HTMLDivElement, KeykioskSplitRowProps>(({ keys, shoes, className, ...props }, ref) => {
  const total = keys + shoes;
  const pct = total === 0 ? 0 : Math.round((keys / total) * 100);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-7 overflow-hidden rounded-md border-2 border-foreground text-xs font-bold tabular-nums">
        <span className="flex items-center bg-foreground px-2 text-background" style={{ width: `${total === 0 ? 50 : (keys / total) * 100}%` }}>{`keys ${keys}`}</span>
        <span className="flex flex-1 items-center border-l-2 border-dashed border-foreground px-2 text-foreground">{`shoes ${shoes}`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total === 0 ? "Split no jobs yet" : `Split keys ${keys}, shoes ${shoes}, ${pct}% keys`}</p>
    </div>
  );
});
KeykioskSplitRow.displayName = "KeykioskSplitRow";

export { KeykioskSplitRow };
