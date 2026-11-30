"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorRemotesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Remotes paired. */
  paired: number;
  /** Remotes in the kit. */
  total: number;
}


/** A remotes row. A handset shape for each remote up to eight, solid when paired and dashed when not, and a line in words (Remotes 2 of 4 paired). Counts are props from the desk, nothing is advised. */
const GaragedoorRemotesRow = React.forwardRef<HTMLDivElement, GaragedoorRemotesRowProps>(({ paired, total, className, ...props }, ref) => {
  const p = Math.min(paired, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-2 text-foreground">{Array.from({ length: Math.min(total, 8) }, (_, i) => (<svg key={i} viewBox="0 0 24 24" className="h-8 w-8" fill={i < p ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < p ? undefined : "3 2.5"}><rect x="5" y="2" width="14" height="20" rx="3" />{i < p ? null : <circle cx="12" cy="8" r="2.2" fill="currentColor" />}</svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{p >= total ? `Remotes all ${total} paired` : `Remotes ${p} of ${total} paired`}</p>
    </div>
  );
});
GaragedoorRemotesRow.displayName = "GaragedoorRemotesRow";

export { GaragedoorRemotesRow };
