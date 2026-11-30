"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayLiftsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lifts done by hour. */
  hours: SlipwayHour[];
}

export interface SlipwayHour {
  id: string;
  /** Hour as written. */
  label: string;
  /** Lifts done in the hour. */
  count: number;
}

/** A lifts by hour row. A tall bar for each hour sized by its lift count with the hour under it, and a line in words (Lifts 9 in all, busiest 10:00 with 4). Counts are props from the desk, nothing is advised. */
const SlipwayLiftsRow = React.forwardRef<HTMLDivElement, SlipwayLiftsRowProps>(({ hours, className, ...props }, ref) => {
  const max = Math.max(1, ...hours.map((h) => h.count));
  const total = hours.reduce((a, h) => a + h.count, 0);
  const top = hours.reduce((a, h) => (h.count > a.count ? h : a), hours[0]);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2">{hours.map((h) => (<li key={h.id} className="flex w-12 flex-none flex-col items-center gap-0.5 text-xs font-bold text-foreground"><span className="flex h-12 w-full items-end rounded-md border-2 border-foreground bg-card"><span className="w-full bg-foreground" style={{ height: `${(h.count / max) * 100}%` }} /></span><span>{h.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total === 0 || !top ? "Lifts none" : `Lifts ${total} in all, busiest ${top.label} with ${top.count}`}</p>
    </div>
  );
});
SlipwayLiftsRow.displayName = "SlipwayLiftsRow";

export { SlipwayLiftsRow };
