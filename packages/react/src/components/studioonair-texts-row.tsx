"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairTextsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Listener texts that are new. */
  fresh: number;
  /** Listener texts already read. */
  read: number;
}


/** A listener texts row. An envelope mark, a solid block for the new texts and an outlined block for the read ones, each with its count, and a line in words (Texts 9 received, 6 read, 3 new). Counts are props from the desk, nothing is advised. */
const StudioonairTextsRow = React.forwardRef<HTMLDivElement, StudioonairTextsRowProps>(({ fresh, read, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-center gap-3 border-border", className)} {...props}>
    <svg aria-hidden viewBox="0 0 32 24" className="h-8 w-10 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"><rect x="3" y="4" width="26" height="16" rx="2" /><path d="M4 6l12 9 12-9" /></svg>
    <div className="flex-1"><div aria-hidden className="flex gap-1 text-xs font-bold tabular-nums"><span className="rounded-md border-2 border-foreground bg-foreground px-2 text-card">{`${fresh} new`}</span><span className="rounded-md border-2 border-foreground px-2 text-foreground">{`${read} read`}</span></div><p role="status" className="mt-1 text-xs font-semibold text-foreground">{`Texts ${fresh + read} received, ${read} read, ${fresh} new`}</p></div>
  </div>
));
StudioonairTextsRow.displayName = "StudioonairTextsRow";

export { StudioonairTextsRow };
