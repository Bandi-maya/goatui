"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeBehindRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Booked time as written. */
  booked: string;
  /** Expected start as written. */
  expected: string;
  /** Minutes behind, from the shop. Zero or less when on time. */
  minutesBehind: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A running behind row. The booked time and the expected start, and the state in words (On time, or 10 min behind) with a tick or a cross. The frame turns to the warning token when behind. The minutes are a prop from the shop, nothing is estimated. */
const FadeBehindRow = React.forwardRef<HTMLDivElement, FadeBehindRowProps>(({ booked, expected, minutesBehind, className, ...props }, ref) => {
  const late = minutesBehind > 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[late ? "warning" : "success"], className)} {...props}>
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground"><span>Booked {booked}</span><span>Expected {expected}</span></div>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-foreground">{late ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{late ? `${minutesBehind} min behind` : "On time"}</p>
    </div>
  );
});
FadeBehindRow.displayName = "FadeBehindRow";

export { FadeBehindRow };
