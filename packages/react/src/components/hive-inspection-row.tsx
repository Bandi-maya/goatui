"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HiveInspectionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Hive name or number. */
  hive: string;
  /** Last inspection date text. */
  lastDate: string;
  /** Days since the last inspection. Supplied by the parent. */
  daysSince: number;
  /** Days after which an inspection counts as overdue. */
  overdueAfter?: number;
  /** Short note from the last inspection. */
  note?: string;
  /** Called when Log inspection is pressed. */
  onLog?: () => void;
}

/** A hive inspection row. Hive, last inspection date and days since in words (Inspected 6 days ago, Overdue by 3 days) with a frame from the success and warning tokens, an optional note, and a Log inspection button. */
const HiveInspectionRow = React.forwardRef<HTMLDivElement, HiveInspectionRowProps>(({ hive, lastDate, daysSince, overdueAfter = 14, note, onLog, className, ...props }, ref) => {
  const over = daysSince - overdueAfter;
  const late = over > 0;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", late ? "border-warning" : "border-success", className)} {...props}>
      <div className="min-w-[10rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{hive}</p>
        <p className="text-xs text-muted-foreground">Last inspected {lastDate}</p>
        <p role="status" className="mt-0.5 text-xs font-semibold text-foreground">{late ? `Overdue by ${over} ${over === 1 ? "day" : "days"}` : daysSince === 0 ? "Inspected today" : `Inspected ${daysSince} ${daysSince === 1 ? "day" : "days"} ago`}</p>
        {note && <p className="mt-0.5 break-words text-xs text-foreground">{note}</p>}
      </div>
      <button type="button" onClick={onLog} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Log inspection</button>
    </div>
  );
});
HiveInspectionRow.displayName = "HiveInspectionRow";

export { HiveInspectionRow };
