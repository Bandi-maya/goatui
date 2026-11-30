"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours of the day with the cuts made. */
  hours: KeykioskHour[];
}

export interface KeykioskHour {
  id: string;
  /** Hour as written. */
  label: string;
  /** Cuts made in the hour. */
  count: number;
}

/** A cuts by hour row. A column for each hour with its count over it and its label under it, and a line in words (Hours 4 listed, 31 cuts, busiest 13:00 12). Counts are props from the desk, nothing is advised. */
const KeykioskHoursRow = React.forwardRef<HTMLDivElement, KeykioskHoursRowProps>(({ hours, className, ...props }, ref) => {
  const total = hours.reduce((a, h) => a + h.count, 0);
  const top = hours.reduce((a, h) => (h.count > a.count ? h : a), hours[0] ?? { id: "", label: "", count: 0 });
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 border-b-4 border-foreground">{hours.map((h) => (<li key={h.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span>{h.count}</span><span className="block w-4 rounded-t-md border-2 border-foreground bg-foreground" style={{ height: `${4 + (h.count / Math.max(1, top.count)) * 36}px` }} /></li>))}</ul>
      <ul aria-hidden className="mt-1 flex justify-around gap-2 text-xs font-semibold text-muted-foreground">{hours.map((h) => (<li key={h.id} className="tabular-nums">{h.label}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total === 0 ? "Hours none cut" : `Hours ${hours.length} listed, ${total} cuts, busiest ${top.label} ${top.count}`}</p>
    </div>
  );
});
KeykioskHoursRow.displayName = "KeykioskHoursRow";

export { KeykioskHoursRow };
