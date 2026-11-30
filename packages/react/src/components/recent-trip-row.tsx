"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecentTripRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  destination: string;
  /** Where from, optional. */
  from?: string;
  /** When, text such as Yesterday or Tue. */
  when: string;
  /** Times you went there. */
  times?: number;
}

/** A recent destination. A clock stroke icon, the destination, a line with the origin and when, and a count of trips when more than one. The whole row is a button that starts navigation. */
const RecentTripRow = React.forwardRef<HTMLButtonElement, RecentTripRowProps>(({ destination, from, when, times, className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} className={cn("flex min-h-14 w-full max-w-md items-center gap-3 rounded-md border-b border-border px-1 py-2 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="7" /><path d="M10 6v4l3 2" /></svg>
    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-foreground">{destination}</span><span className="block truncate text-xs text-muted-foreground">{from ? `From ${from}, ` : ""}{when}</span></span>
    {times !== undefined && times > 1 && <span className="shrink-0 rounded-md border border-foreground px-1.5 text-xs font-semibold tabular-nums text-foreground">{times} trips</span>}
  </button>
));
RecentTripRow.displayName = "RecentTripRow";

export { RecentTripRow };
