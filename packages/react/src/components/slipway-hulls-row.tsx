"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayHullsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hull length in metres. */
  lengthM: number;
  /** Longest hull the slipway lists, in metres. */
  limitM: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hull length row. A ruler strip with a heavy mark at the limit and the hull length filled, and a line in words (Hull 7.2 m, 0.8 m under the 8.0 m limit, or Hull 8.6 m, 0.6 m over the 8.0 m limit, or Hull 8.0 m, on the 8.0 m limit). The frame turns to the warning token over the limit. Lengths are props from the desk, nothing is advised. */
const SlipwayHullsRow = React.forwardRef<HTMLDivElement, SlipwayHullsRowProps>(({ lengthM, limitM, className, ...props }, ref) => {
  const over = lengthM > limitM;
  const span = Math.max(lengthM, limitM, 1) * 1.15;
  const d = Math.abs(lengthM - limitM).toFixed(1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(lengthM / span) * 100}%` }} /><span className="absolute -inset-y-1 w-1 rounded-md bg-foreground" style={{ left: `calc(${(limitM / span) * 100}% - 2px)` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{lengthM === limitM ? `Hull ${lengthM.toFixed(1)} m, on the ${limitM.toFixed(1)} m limit` : `Hull ${lengthM.toFixed(1)} m, ${d} m ${over ? "over" : "under"} the ${limitM.toFixed(1)} m limit`}</p>
    </div>
  );
});
SlipwayHullsRow.displayName = "SlipwayHullsRow";

export { SlipwayHullsRow };
