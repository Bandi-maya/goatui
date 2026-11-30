"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarmentDropoffTicketRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ticket number. */
  ticket: string;
  /** Garment, for example Navy wool jacket. */
  garment: string;
  /** Customer name. */
  customer: string;
  /** Jobs on the ticket. */
  jobs: string[];
  /** Days until due. Zero is today, negative is overdue. Supplied by the parent. */
  daysUntilDue: number;
}

/** A garment drop-off ticket row. Ticket number, garment and customer, the jobs, and the due state in words (Due in 3 days, Due today, Overdue by 1 day) with a frame from the success, warning and destructive tokens. The day count comes from the parent. */
const GarmentDropoffTicketRow = React.forwardRef<HTMLDivElement, GarmentDropoffTicketRowProps>(({ ticket, garment, customer, jobs, daysUntilDue, className, ...props }, ref) => {
  const late = daysUntilDue < 0, today = daysUntilDue === 0;
  const d = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;
  const word = late ? `Overdue by ${d(-daysUntilDue)}` : today ? "Due today" : `Due in ${d(daysUntilDue)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", late ? "border-destructive" : today ? "border-warning" : "border-success", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="font-mono text-sm font-semibold text-foreground">{ticket}</p><p role="status" className="text-xs font-semibold text-foreground">{word}</p></div>
      <p className="break-words text-sm text-foreground">{garment}, {customer}</p>
      {jobs.length > 0 && <ul className="mt-1 list-disc pl-4 text-xs text-muted-foreground">{jobs.map((j) => <li key={j}>{j}</li>)}</ul>}
    </div>
  );
});
GarmentDropoffTicketRow.displayName = "GarmentDropoffTicketRow";

export { GarmentDropoffTicketRow };
