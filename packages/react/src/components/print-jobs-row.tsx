"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PrintJobState = "queued" | "printing" | "finishing" | "packed" | "shipped";

export interface PrintJob {
  id: string;
  /** Job name, for example 24 prints, 10 x 15 cm. */
  name: string;
  /** State of the job, set by the shop. */
  state: PrintJobState;
}

export interface PrintJobsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Order reference text. */
  order: string;
  /** Jobs in the order, each with its own state. */
  jobs: PrintJob[];
}

const JW: Record<PrintJobState, string> = { queued: "Queued", printing: "Printing", finishing: "Finishing", packed: "Packed", shipped: "Shipped" };
const JD: PrintJobState[] = ["packed", "shipped"];

/** An order status row with one state per job. The order reference and each job with its state in words (Queued, Printing, Finishing, Packed, Shipped), a mark once it is packed or shipped, and a line counting the jobs that are packed or shipped (2 of 3 jobs packed or shipped). When all are, the frame takes the success token. States are props. */
const PrintJobsRow = React.forwardRef<HTMLDivElement, PrintJobsRowProps>(({ order, jobs, className, ...props }, ref) => {
  const n = jobs.filter((j) => JD.includes(j.state)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", jobs.length > 0 && n === jobs.length ? "border-success" : "border-border", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{order}</p>
      <ul className="mt-1 flex flex-col gap-1">{jobs.map((j) => <li key={j.id} className="flex items-start justify-between gap-2 text-xs"><span className="min-w-0 break-words font-semibold text-foreground">{j.name}</span><span className="inline-flex shrink-0 items-center gap-1 font-semibold text-foreground">{JD.includes(j.state) && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{JW[j.state]}</span></li>)}</ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{n} of {jobs.length} jobs packed or shipped</p>
    </div>
  );
});
PrintJobsRow.displayName = "PrintJobsRow";

export { PrintJobsRow };
