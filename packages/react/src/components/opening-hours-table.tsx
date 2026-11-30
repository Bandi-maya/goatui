"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpeningDay { day: string; /** "9:00 - 17:00" style text, or null when closed. */ hours: string | null }

export interface OpeningHoursTableProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seven rows, Monday first. */
  days: OpeningDay[];
  /** Index of today in days. Highlights the row. */
  today?: number;
  /** Shows an Open or Closed badge in the header. */
  openNow?: boolean;
}

/** A week of opening hours. Today is marked and bold, closed days are muted, and the header carries an Open or Closed badge. */
const OpeningHoursTable = React.forwardRef<HTMLDivElement, OpeningHoursTableProps>(({ days, today, openNow, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-72 max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
    <div className="mb-2 flex items-center justify-between"><h3 className="m-0 text-sm font-semibold text-foreground">Opening hours</h3>
      {openNow !== undefined && <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", openNow ? "bg-emerald-500/15 text-emerald-500" : "bg-destructive/15 text-destructive")}>{openNow ? "Open now" : "Closed"}</span>}
    </div>
    <table className="w-full border-collapse text-sm"><tbody>
      {days.map((d, i) => (
        <tr key={d.day} aria-current={i === today ? "date" : undefined} className={cn(i === today && "bg-muted")}>
          <th scope="row" className={cn("rounded-l-full py-1.5 pl-3 text-left font-normal", i === today ? "font-semibold text-foreground" : "text-muted-foreground")}>{d.day}</th>
          <td className={cn("rounded-r-full py-1.5 pr-3 text-right tabular-nums", i === today ? "font-semibold text-foreground" : d.hours ? "text-foreground" : "text-muted-foreground")}>{d.hours ?? "Closed"}</td>
        </tr>
      ))}
    </tbody></table>
  </div>
));
OpeningHoursTable.displayName = "OpeningHoursTable";

export { OpeningHoursTable };
