"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface UrgentNeedAlertRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Blood group text, for example O negative. */
  group: string;
  /** Units still needed. */
  units: number;
  /** Where to give. */
  site: string;
  /** Deadline text, for example by Friday. */
  deadline: string;
  /** Called when Book now is pressed. */
  onBook?: () => void;
}

/** An urgent need alert row. A destructive frame, the words Urgent need with an exclamation mark, the blood group and units needed, the site and deadline, and a Book now button. The parent supplies the need. */
const UrgentNeedAlertRow = React.forwardRef<HTMLDivElement, UrgentNeedAlertRowProps>(({ group, units, site, deadline, onBook, className, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 border-destructive bg-card p-3", className)} {...props}>
    <div className="min-w-[10rem] flex-1">
      <p className="inline-flex items-center gap-1 rounded-md border-2 border-destructive bg-destructive px-1.5 py-0.5 text-xs font-semibold text-destructive-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M10 4v7M10 15.5v.5" /></svg>Urgent need</p>
      <p className="mt-1 text-sm font-semibold text-foreground">{group}, {units} {units === 1 ? "unit" : "units"} needed</p>
      <p className="text-xs text-muted-foreground">{site}, {deadline}</p>
    </div>
    <button type="button" onClick={onBook} className="min-h-10 shrink-0 rounded-md border-2 border-primary bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Book now</button>
  </div>
));
UrgentNeedAlertRow.displayName = "UrgentNeedAlertRow";

export { UrgentNeedAlertRow };
