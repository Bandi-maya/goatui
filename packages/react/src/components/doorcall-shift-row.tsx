"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallShiftRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours the tech has worked. */
  hours: number;
  /** Hours the shift lists. */
  shiftHours: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));

/** A tech shift row. A bar with a divider for each listed hour and the hours worked filled, and a line in words (Shift 6.5 of 8 h, 1.5 h left, or Shift 9 h, 1 h over the 8 h shift). The frame turns to the warning token past the shift. Hours are props from the desk, nothing is advised. */
const DoorcallShiftRow = React.forwardRef<HTMLDivElement, DoorcallShiftRowProps>(({ hours, shiftHours, className, ...props }, ref) => {
  const over = hours > shiftHours;
  const span = Math.max(hours, shiftHours, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-5 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(hours / span) * 100}%` }} />{Array.from({ length: Math.max(Math.floor(span) - 1, 0) }, (_, i) => (<span key={i} className="absolute inset-y-0 w-0.5 bg-card mix-blend-difference" style={{ left: `${((i + 1) / span) * 100}%` }} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Shift ${num(hours)} h, ${num(hours - shiftHours)} h over the ${num(shiftHours)} h shift` : `Shift ${num(hours)} of ${num(shiftHours)} h, ${num(shiftHours - hours)} h left`}</p>
    </div>
  );
});
DoorcallShiftRow.displayName = "DoorcallShiftRow";

export { DoorcallShiftRow };
