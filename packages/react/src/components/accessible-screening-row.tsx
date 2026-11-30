"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AccessFeature {
  label: string;
  /** Whether it is offered at this screening. */
  available: boolean;
}

export interface AccessibleScreeningRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Film title. */
  film: string;
  /** Showtime text. */
  time: string;
  /** Access features and whether each is offered. */
  features: AccessFeature[];
  /** Wheelchair spaces left, when known. */
  spaces?: number;
}

/** An accessible screening row. Film and time, each access feature (captions, audio description, step free access) with Available or Not offered in words and a mark, and wheelchair spaces left. Offers are props. */
const AccessibleScreeningRow = React.forwardRef<HTMLDivElement, AccessibleScreeningRowProps>(({ film, time, features, spaces, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <p className="break-words text-sm font-semibold text-foreground">{film}, {time}</p>
    <ul className="mt-1 flex flex-col gap-0.5">
      {features.map((f) => <li key={f.label} className="flex flex-wrap items-center justify-between gap-x-3 text-xs"><span className={f.available ? "text-foreground" : "text-muted-foreground"}>{f.label}</span><span className="inline-flex items-center gap-1 font-semibold text-foreground">{f.available && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{f.available ? "Available" : "Not offered"}</span></li>)}
    </ul>
    {spaces !== undefined && <p role="status" className="mt-1 text-xs font-semibold text-foreground">{spaces <= 0 ? "No wheelchair spaces left" : `${spaces} wheelchair ${spaces === 1 ? "space" : "spaces"} left`}</p>}
  </div>
));
AccessibleScreeningRow.displayName = "AccessibleScreeningRow";

export { AccessibleScreeningRow };
