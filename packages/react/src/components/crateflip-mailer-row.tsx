"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipMailerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Records going in the mailer. */
  records: number;
  /** Records the mailer holds. */
  capacity: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A mailer fill row. One slot per place in the mailer, filled for each record, and a line in words (3 of 4 records in the mailer, 1 free, or 5 records, 1 over the 4 record mailer). The frame turns to the destructive token when over. Counts are props from the counter, nothing is shipped. */
const CrateflipMailerRow = React.forwardRef<HTMLDivElement, CrateflipMailerRowProps>(({ records, capacity, className, ...props }, ref) => {
  const over = records > capacity;
  const slots = Math.max(records, capacity);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "destructive" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: slots }, (_, i) => (<span key={i} className={cn("h-8 flex-1 rounded-md border-2 border-foreground", i < records ? "bg-foreground" : "bg-card", i >= capacity && "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `${plural(records, "record")}, ${records - capacity} over the ${capacity} record mailer` : records === capacity ? `${records} of ${capacity} records in the mailer, full` : `${records} of ${capacity} records in the mailer, ${capacity - records} free`}</p>
    </div>
  );
});
CrateflipMailerRow.displayName = "CrateflipMailerRow";

export { CrateflipMailerRow };
