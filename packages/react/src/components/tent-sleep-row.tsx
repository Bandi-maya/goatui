"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentSleepRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tent as written, for example Dome 4. */
  name: string;
  /** Sleeping places the shop states. */
  sleeps: number;
  /** People in the party. */
  party: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A sleeping places row. One cell for each place, solid for people and open for the places left, and the state in words (3 of 4 places used, 1 left, or Full, or Over by 1 at 4 places). The frame turns to the success token when full and the destructive token when over. Counts are props from the desk, nothing is advised. */
const TentSleepRow = React.forwardRef<HTMLDivElement, TentSleepRowProps>(({ name, sleeps, party, className, ...props }, ref) => {
  const over = party > sleeps;
  const full = party === sleeps;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "destructive" : full ? "success" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{name}</p>
      <div aria-hidden className="mt-2 flex flex-wrap gap-1">{Array.from({ length: Math.max(sleeps, party) }, (_, i) => <span key={i} className={cn("block h-5 w-8 rounded-md border-2 border-foreground", i < party ? "bg-foreground" : "bg-card")} />)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : full ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{over ? `Over by ${party - sleeps} at ${plural(sleeps, "place")}` : full ? "Full" : `${party} of ${plural(sleeps, "place")} used, ${sleeps - party} left`}</p>
    </div>
  );
});
TentSleepRow.displayName = "TentSleepRow";

export { TentSleepRow };
