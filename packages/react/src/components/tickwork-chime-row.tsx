"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkChimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hour the clock shows, from 1 to 12. */
  hour: number;
  /** Strikes counted at the hour. */
  struck: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A strike count row. One cell for each strike expected at the hour, solid for those struck, with extra cells outlined when it struck too many, and the result in words (Struck 4 at 4 o'clock, matches, or Struck 3 at 4 o'clock, 1 short, or 1 over). The frame turns to the warning token when the count is off. Counts are props from the bench, nothing is advised. */
const TickworkChimeRow = React.forwardRef<HTMLDivElement, TickworkChimeRowProps>(({ hour, struck, className, ...props }, ref) => {
  const d = struck - hour;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d === 0 ? "plain" : "warning"], className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.max(hour, struck) }, (_, i) => <span key={i} className={cn("block h-5 w-5 rounded-full border-2 border-foreground", i < struck ? "bg-foreground" : "border-dashed bg-card", i >= hour && "ring-2 ring-foreground ring-offset-2 ring-offset-card")} />)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`Struck ${struck} at ${hour} o'clock, ${d === 0 ? "matches" : `${Math.abs(d)} ${d < 0 ? "short" : "over"}`}`}</p>
    </div>
  );
});
TickworkChimeRow.displayName = "TickworkChimeRow";

export { TickworkChimeRow };
