"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayWinchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cable paid out, in metres. */
  paidOut: number;
  /** Cable on the drum, in metres. */
  cableM: number;
}


/** A winch cable row. A bar for the cable on the drum with the paid out part filled and tick marks every tenth, and a line in words (Winch 18 of 30 m paid out, 12 m left, or Winch fully paid out, 30 m). Metres are props from the desk, nothing is advised. */
const SlipwayWinchRow = React.forwardRef<HTMLDivElement, SlipwayWinchRowProps>(({ paidOut, cableM, className, ...props }, ref) => {
  const p = Math.max(0, Math.min(paidOut, cableM));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-5 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${cableM > 0 ? (p / cableM) * 100 : 0}%` }} />{Array.from({ length: 9 }, (_, i) => (<span key={i} className="absolute bottom-0 h-1.5 w-0.5 bg-card mix-blend-difference" style={{ left: `${(i + 1) * 10}%` }} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{p >= cableM ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{p >= cableM ? `Winch fully paid out, ${cableM} m` : `Winch ${p} of ${cableM} m paid out, ${cableM - p} m left`}</p>
    </div>
  );
});
SlipwayWinchRow.displayName = "SlipwayWinchRow";

export { SlipwayWinchRow };
