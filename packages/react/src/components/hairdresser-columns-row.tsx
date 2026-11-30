"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserColumnsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stylist columns with their bookings today. */
  columns: HairdresserColumn[];
}

export interface HairdresserColumn {
  id: string;
  /** Stylist as written. */
  label: string;
  /** Bookings today. */
  bookings: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A stylist columns row. A column for each stylist with a block for every booking today and the count under the name, and a line in words (Columns 3 stylists, 22 bookings). Counts are props from the desk, nothing is advised. */
const HairdresserColumnsRow = React.forwardRef<HTMLDivElement, HairdresserColumnsRowProps>(({ columns, className, ...props }, ref) => {
  const total = columns.reduce((a, c) => a + c.bookings, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-3 text-xs font-bold tabular-nums text-foreground">{columns.map((c) => (<li key={c.id} className="flex flex-1 flex-col items-center gap-1"><span className="flex min-h-10 flex-col-reverse items-center gap-0.5">{Array.from({ length: Math.min(c.bookings, 12) }, (_, i) => (<span key={i} className="h-2 w-8 rounded-md border-2 border-foreground bg-foreground" />))}</span><span>{c.label}</span><span className="font-semibold">{c.bookings}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{columns.length === 0 ? "Columns none open" : `Columns ${plural(columns.length, "stylist")}, ${plural(total, "booking")}`}</p>
    </div>
  );
});
HairdresserColumnsRow.displayName = "HairdresserColumnsRow";

export { HairdresserColumnsRow };
