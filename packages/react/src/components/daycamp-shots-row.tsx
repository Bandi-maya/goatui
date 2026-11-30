"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampShotsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Records on file for the dog. */
  records: DaycampShot[];
}

export interface DaycampShot {
  id: string;
  /** Record as written, for example Rabies. */
  label: string;
  /** Days left on the record, below zero when expired. */
  daysLeft: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A records on file row. One line per record with the days left as the desk lists them, a tick when on file and a cross with Expired when the days left are below zero, and a line in words (1 of 3 records expired, or All 3 records on file). Dates come from the desk as days left, nothing is advised. */
const DaycampShotsRow = React.forwardRef<HTMLDivElement, DaycampShotsRowProps>(({ records, className, ...props }, ref) => {
  const out = records.filter((r) => r.daysLeft < 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", out > 0 ? "border-warning" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{records.map((r) => { const e = r.daysLeft < 0; return (
        <li key={r.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", e ? "border-dashed border-warning" : "border-border")}><span>{r.label}</span><span className="inline-flex items-center gap-1">{e ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{e ? `Expired ${plural(-r.daysLeft, "day")} ago` : `${plural(r.daysLeft, "day")} left`}</span></li>); })}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{out === 0 ? `All ${records.length} records on file` : `${out} of ${records.length} records expired`}</p>
    </div>
  );
});
DaycampShotsRow.displayName = "DaycampShotsRow";

export { DaycampShotsRow };
