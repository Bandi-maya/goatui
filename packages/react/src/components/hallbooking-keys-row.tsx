"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingKeysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Keys handed out. */
  out: number;
  /** Keys the hall holds. */
  keys: number;
}


/** A keys out row. One key shape for each key, a ring and a bar, solid when out and dashed when in the box, and a line in words (Keys 2 of 3 out, 1 in, or Keys 3 of 3 out, none in). Counts are props from the desk, nothing is advised. */
const HallbookingKeysRow = React.forwardRef<HTMLDivElement, HallbookingKeysRowProps>(({ out, keys, className, ...props }, ref) => {
  const o = Math.min(out, keys);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-3">{Array.from({ length: Math.min(keys, 12) }, (_, i) => (<span key={i} className="inline-flex items-center"><span className={cn("h-4 w-4 rounded-md border-2 border-foreground", i < o ? "bg-foreground" : "border-dashed bg-card")} /><span className={cn("h-0 w-5 border-b-2 border-foreground", i < o ? "" : "border-dashed")} /></span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{o >= keys ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{o >= keys ? `Keys ${keys} of ${keys} out, none in` : `Keys ${o} of ${keys} out, ${keys - o} in`}</p>
    </div>
  );
});
HallbookingKeysRow.displayName = "HallbookingKeysRow";

export { HallbookingKeysRow };
