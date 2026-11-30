"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperGatesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gates closed. */
  closed: number;
  /** Gates on the lock. */
  gates: number;
}


/** A lock gates row. A pair of beams for each gate, solid with a tick for one closed and an outline for one open, and a line in words (Gates 3 of 4 gates closed). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperGatesRow = React.forwardRef<HTMLDivElement, LockkeeperGatesRowProps>(({ closed, gates, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(gates, 24) }, (_, i) => (<li key={i} className={cn("flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground", i < closed ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < closed ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : <span className="block h-full w-0.5 bg-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Gates ${closed} of ${gates} gates closed`}</p>
    </div>
  );
});
LockkeeperGatesRow.displayName = "LockkeeperGatesRow";

export { LockkeeperGatesRow };
