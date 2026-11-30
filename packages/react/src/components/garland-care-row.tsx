"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandCareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours the stems have been out of water. */
  hoursOut: number;
  /** Hours out of water the grower lists as the limit. */
  limitHours: number;
}

const num = (n: number) => Number(n.toFixed(1));
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A time out of water row. A bar for the hours out against the listed limit, and the state in words (Out of water 3 h, limit 4 h, 1 h left, or 2 h over). The frame turns to the warning token once over. Hours are props from the florist, nothing is advised. */
const GarlandCareRow = React.forwardRef<HTMLDivElement, GarlandCareRowProps>(({ hoursOut, limitHours, className, ...props }, ref) => {
  const left = limitHours - hoursOut;
  const top = Math.max(hoursOut, limitHours, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[left < 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Hours out of water" aria-valuemin={0} aria-valuemax={top} aria-valuenow={hoursOut} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(hoursOut / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(limitHours / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{left < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{`Out of water ${num(hoursOut)} h, limit ${num(limitHours)} h, ${num(Math.abs(left))} h ${left < 0 ? "over" : "left"}`}</p>
    </div>
  );
});
GarlandCareRow.displayName = "GarlandCareRow";

export { GarlandCareRow };
