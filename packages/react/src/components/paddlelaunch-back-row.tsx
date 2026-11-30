"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchBackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Craft returned to the desk. */
  returned: number;
  /** Craft that went out. */
  wentOut: number;
}


/** A craft returned row. One cell for each craft that went out, with a tick for each one back and a ring for each one still out, and a line in words (Back 5 of 9 craft returned, 4 out, or All 9 craft back). Counts are props from the desk, nothing is advised. */
const PaddlelaunchBackRow = React.forwardRef<HTMLDivElement, PaddlelaunchBackRowProps>(({ returned, wentOut, className, ...props }, ref) => {
  const r = Math.min(returned, wentOut);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: wentOut }, (_, i) => (<span key={i} className={cn("flex h-6 flex-1 items-center justify-center rounded-md border-2 border-foreground", i < r ? "bg-foreground text-background" : "border-dashed bg-card text-foreground")}>{i < r ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{r >= wentOut ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{r >= wentOut ? `All ${wentOut} craft back` : `Back ${r} of ${wentOut} craft returned, ${wentOut - r} out`}</p>
    </div>
  );
});
PaddlelaunchBackRow.displayName = "PaddlelaunchBackRow";

export { PaddlelaunchBackRow };
